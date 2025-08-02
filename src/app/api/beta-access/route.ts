import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { rateLimit } from '@/lib/rate-limit';
import { z } from 'zod';

const inviteSchema = z.object({
  email: z.string().email(),
  adminKey: z.string(),
});

const claimSchema = z.object({
  inviteCode: z.string(),
  email: z.string().email(),
  name: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitResult = await rateLimit(request, 'beta-access');
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { action, ...data } = body;

    if (action === 'invite') {
      const { email, adminKey } = inviteSchema.parse(data);
      
      // Verify admin key (in production, use proper authentication)
      if (adminKey !== process.env.ADMIN_KEY) {
        return NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        );
      }

      // Find waitlist entry
      const waitlistEntry = await db.waitlistEntry.findUnique({
        where: { email },
      });

      if (!waitlistEntry) {
        return NextResponse.json(
          { error: 'Email not found on waitlist' },
          { status: 404 }
        );
      }

      // Update waitlist status
      await db.waitlistEntry.update({
        where: { email },
        data: { status: 'invited' },
      });

      // Track analytics
      await db.userAnalytics.create({
        data: {
          eventType: 'beta_invited',
          eventData: JSON.stringify({ email }),
          ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
          userAgent: request.headers.get('user-agent') || 'unknown',
        },
      });

      return NextResponse.json({
        success: true,
        message: 'Beta access invitation sent',
        inviteCode: waitlistEntry.inviteCode,
      });
    }

    if (action === 'claim') {
      const { inviteCode, email, name } = claimSchema.parse(data);

      // Validate invite code
      const waitlistEntry = await db.waitlistEntry.findFirst({
        where: { 
          OR: [
            { inviteCode, email },
            { inviteCode },
          ],
        },
      });

      if (!waitlistEntry) {
        return NextResponse.json(
          { error: 'Invalid invite code' },
          { status: 404 }
        );
      }

      if (waitlistEntry.status === 'accepted') {
        return NextResponse.json(
          { error: 'Invite code already used' },
          { status: 400 }
        );
      }

      // Check if user already exists
      const existingUser = await db.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        // Update existing user to beta plan
        await db.user.update({
          where: { email },
          data: { plan: 'beta' },
        });
      } else {
        // Create new user with beta plan
        await db.user.create({
          data: {
            email,
            name,
            plan: 'beta',
          },
        });
      }

      // Update waitlist entry
      await db.waitlistEntry.update({
        where: { id: waitlistEntry.id },
        data: { status: 'accepted' },
      });

      // Handle referral rewards
      if (waitlistEntry.referredBy) {
        const referrer = await db.user.findUnique({
          where: { email: waitlistEntry.referredBy },
        });

        if (referrer) {
          // Update referral status
          await db.referral.updateMany({
            where: {
              referrerId: referrer.id,
              status: 'pending',
            },
            data: { status: 'completed' },
          });

          // Track referral completion
          await db.userAnalytics.create({
            data: {
              userId: referrer.id,
              eventType: 'referral_completed',
              eventData: JSON.stringify({ referredEmail: email }),
            },
          });
        }
      }

      // Track analytics
      await db.userAnalytics.create({
        data: {
          eventType: 'beta_claimed',
          eventData: JSON.stringify({ email, referredBy: waitlistEntry.referredBy }),
          ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
          userAgent: request.headers.get('user-agent') || 'unknown',
        },
      });

      return NextResponse.json({
        success: true,
        message: 'Beta access claimed successfully',
        plan: 'beta',
      });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Beta access error:', error);
    return NextResponse.json(
      { error: 'Failed to process beta access request' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    if (action === 'stats') {
      // Get beta access statistics
      const [totalWaitlist, invitedCount, acceptedCount, betaUsers] = await Promise.all([
        db.waitlistEntry.count(),
        db.waitlistEntry.count({ where: { status: 'invited' } }),
        db.waitlistEntry.count({ where: { status: 'accepted' } }),
        db.user.count({ where: { plan: 'beta' } }),
      ]);

      return NextResponse.json({
        totalWaitlist,
        invitedCount,
        acceptedCount,
        betaUsers,
        conversionRate: totalWaitlist > 0 ? (acceptedCount / totalWaitlist) * 100 : 0,
      });
    }

    if (action === 'queue') {
      // Get next batch of users to invite
      const batchSize = parseInt(searchParams.get('batchSize') || '10');
      const adminKey = searchParams.get('adminKey');

      if (adminKey !== process.env.ADMIN_KEY) {
        return NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        );
      }

      const nextBatch = await db.waitlistEntry.findMany({
        where: { status: 'waiting' },
        orderBy: { position: 'asc' },
        take: batchSize,
      });

      return NextResponse.json({
        batch: nextBatch,
        batchSize: nextBatch.length,
      });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Beta access stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch beta access stats' },
      { status: 500 }
    );
  }
}