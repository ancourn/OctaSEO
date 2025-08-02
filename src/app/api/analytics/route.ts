import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { rateLimit } from '@/lib/rate-limit';

export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitResult = await rateLimit(request, 'analytics');
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get('timeframe') || '7d'; // 7d, 30d, 90d
    const userId = searchParams.get('userId');

    // Calculate date range
    const now = new Date();
    let startDate = new Date();
    
    switch (timeframe) {
      case '7d':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(now.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(now.getDate() - 90);
        break;
      default:
        startDate.setDate(now.getDate() - 7);
    }

    // Get overall analytics
    const [totalUsers, totalWaitlist, totalReferrals, totalAnalyses] = await Promise.all([
      db.user.count(),
      db.waitlistEntry.count(),
      db.referral.count(),
      db.userAnalytics.count({
        where: {
          eventType: 'analysis',
          createdAt: { gte: startDate },
        },
      }),
    ]);

    // Get user growth data
    const userGrowth = await db.user.groupBy({
      by: ['createdAt'],
      _count: {
        id: true,
      },
      where: {
        createdAt: { gte: startDate },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    // Get waitlist growth data
    const waitlistGrowth = await db.waitlistEntry.groupBy({
      by: ['createdAt'],
      _count: {
        id: true,
      },
      where: {
        createdAt: { gte: startDate },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    // Get event analytics
    const eventAnalytics = await db.userAnalytics.groupBy({
      by: ['eventType'],
      _count: {
        id: true,
      },
      where: {
        createdAt: { gte: startDate },
      },
    });

    // Get plan distribution
    const planDistribution = await db.user.groupBy({
      by: ['plan'],
      _count: {
        id: true,
      },
    });

    // Get referral stats
    const referralStats = await db.referral.groupBy({
      by: ['status'],
      _count: {
        id: true,
      },
    });

    // Get daily active users
    const dailyActiveUsers = await db.userAnalytics.groupBy({
      by: ['createdAt'],
      _count: {
        userId: true,
      },
      where: {
        createdAt: { gte: startDate },
      },
    });

    // If userId is provided, get user-specific analytics
    let userAnalytics = null;
    if (userId) {
      const userEvents = await db.userAnalytics.findMany({
        where: {
          userId,
          createdAt: { gte: startDate },
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: 50,
      });

      userAnalytics = {
        totalEvents: userEvents.length,
        events: userEvents,
        eventTypes: userEvents.reduce((acc, event) => {
          acc[event.eventType] = (acc[event.eventType] || 0) + 1;
          return acc;
        }, {} as Record<string, number>),
      };
    }

    return NextResponse.json({
      overview: {
        totalUsers,
        totalWaitlist,
        totalReferrals,
        totalAnalyses,
      },
      growth: {
        users: userGrowth,
        waitlist: waitlistGrowth,
        dailyActiveUsers,
      },
      events: eventAnalytics,
      plans: planDistribution,
      referrals: referralStats,
      userAnalytics,
      timeframe,
    });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitResult = await rateLimit(request, 'analytics');
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { userId, eventType, eventData } = body;

    if (!userId || !eventType) {
      return NextResponse.json(
        { error: 'userId and eventType are required' },
        { status: 400 }
      );
    }

    // Create analytics event
    const analyticsEvent = await db.userAnalytics.create({
      data: {
        userId,
        eventType,
        eventData: eventData ? JSON.stringify(eventData) : null,
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    return NextResponse.json({
      success: true,
      eventId: analyticsEvent.id,
    });
  } catch (error) {
    console.error('Analytics event creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create analytics event' },
      { status: 500 }
    );
  }
}