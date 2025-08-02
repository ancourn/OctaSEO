import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { rateLimit } from '@/lib/rate-limit';
import { z } from 'zod';

const referralSchema = z.object({
  userId: z.string(),
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitResult = await rateLimit(request, 'referrals');
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { userId } = referralSchema.parse(body);

    // Check if user exists
    const user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Check if user already has a referral code
    const existingReferral = await db.referral.findFirst({
      where: { referrerId: userId },
    });

    if (existingReferral) {
      return NextResponse.json({
        code: existingReferral.code,
        message: 'Referral code already exists',
      });
    }

    // Generate referral code
    const code = `REF-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create referral entry
    const referral = await db.referral.create({
      data: {
        referrerId: userId,
        referredId: userId, // Temporary, will be updated when someone uses it
        code,
        status: 'pending',
        reward: 7, // 7 days of free access
      },
    });

    // Track analytics
    await db.userAnalytics.create({
      data: {
        userId,
        eventType: 'referral_created',
        eventData: JSON.stringify({ code }),
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    return NextResponse.json({
      code,
      message: 'Referral code created successfully',
    });
  } catch (error) {
    console.error('Referral creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create referral code' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');
    const userId = searchParams.get('userId');

    if (code) {
      // Validate referral code
      const referral = await db.referral.findUnique({
        where: { code },
        include: {
          referrer: {
            select: { id: true, name: true, email: true },
          },
        },
      });

      if (!referral) {
        return NextResponse.json(
          { error: 'Invalid referral code' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        valid: true,
        referrer: referral.referrer,
        reward: referral.reward,
      });
    }

    if (userId) {
      // Get user's referral stats
      const referrals = await db.referral.findMany({
        where: { referrerId: userId },
        include: {
          referred: {
            select: { id: true, name: true, email: true, createdAt: true },
          },
        },
      });

      const stats = {
        totalReferrals: referrals.length,
        completedReferrals: referrals.filter(r => r.status === 'completed').length,
        pendingReferrals: referrals.filter(r => r.status === 'pending').length,
        totalRewards: referrals.reduce((sum, r) => sum + r.reward, 0),
        referrals: referrals.map(r => ({
          id: r.id,
          code: r.code,
          status: r.status,
          reward: r.reward,
          referred: r.referred,
          createdAt: r.createdAt,
        })),
      };

      return NextResponse.json(stats);
    }

    return NextResponse.json(
      { error: 'Either code or userId parameter is required' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Referral lookup error:', error);
    return NextResponse.json(
      { error: 'Failed to lookup referral' },
      { status: 500 }
    );
  }
}