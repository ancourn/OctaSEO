import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { rateLimit } from '@/lib/rate-limit';
import { z } from 'zod';

const waitlistSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
  referralCode: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitResult = await rateLimit(request, 'waitlist');
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { email, name, referralCode } = waitlistSchema.parse(body);

    // Check if already on waitlist
    const existingEntry = await db.waitlistEntry.findUnique({
      where: { email },
    });

    if (existingEntry) {
      return NextResponse.json(
        { error: 'Email already on waitlist' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User already has an account' },
        { status: 400 }
      );
    }

    // Handle referral
    let referredBy = null;
    if (referralCode) {
      const referral = await db.referral.findUnique({
        where: { code: referralCode },
        include: { referrer: true },
      });

      if (referral) {
        referredBy = referral.referrer.email;
      }
    }

    // Get current position
    const lastEntry = await db.waitlistEntry.findFirst({
      orderBy: { position: 'desc' },
    });

    const position = lastEntry ? lastEntry.position + 1 : 1;

    // Generate invite code
    const inviteCode = `BETA-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create waitlist entry
    const waitlistEntry = await db.waitlistEntry.create({
      data: {
        email,
        name,
        position,
        referredBy,
        inviteCode,
      },
    });

    // Track analytics
    await db.userAnalytics.create({
      data: {
        eventType: 'waitlist_join',
        eventData: JSON.stringify({
          position,
          hasReferral: !!referralCode,
          referredBy,
        }),
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    return NextResponse.json({
      success: true,
      position,
      inviteCode,
      message: `You're #${position} on the waitlist!`,
    });
  } catch (error) {
    console.error('Waitlist error:', error);
    return NextResponse.json(
      { error: 'Failed to join waitlist' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { error: 'Email parameter is required' },
        { status: 400 }
      );
    }

    const entry = await db.waitlistEntry.findUnique({
      where: { email },
    });

    if (!entry) {
      return NextResponse.json(
        { error: 'Waitlist entry not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      position: entry.position,
      status: entry.status,
      inviteCode: entry.inviteCode,
    });
  } catch (error) {
    console.error('Waitlist lookup error:', error);
    return NextResponse.json(
      { error: 'Failed to lookup waitlist status' },
      { status: 500 }
    );
  }
}