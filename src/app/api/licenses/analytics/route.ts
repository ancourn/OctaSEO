import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const licenseId = searchParams.get('licenseId');
    const userId = searchParams.get('userId');
    const platform = searchParams.get('platform');
    const period = searchParams.get('period') || '30d'; // 7d, 30d, 90d, 1y

    if (!licenseId && !userId) {
      return NextResponse.json(
        { error: 'License ID or User ID is required' },
        { status: 400 }
      );
    }

    // Calculate date range based on period
    const now = new Date();
    let startDate: Date;
    
    switch (period) {
      case '7d':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case '30d':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case '90d':
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      case '1y':
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    // Build where clause
    const whereClause: any = {
      createdAt: {
        gte: startDate
      }
    };

    if (licenseId) {
      whereClause.licenseId = licenseId;
    }

    if (userId) {
      whereClause.license = {
        userId: userId
      };
    }

    if (platform) {
      whereClause.platform = platform;
    }

    // Get usage data
    const usageData = await db.licenseUsage.findMany({
      where: whereClause,
      orderBy: { createdAt: 'asc' }
    });

    // Aggregate data by day
    const dailyUsage = aggregateUsageByDay(usageData);
    
    // Get platform distribution
    const platformDistribution = getPlatformDistribution(usageData);
    
    // Get total usage
    const totalUsage = usageData.length;
    
    // Get unique IPs (approximate unique users)
    const uniqueIPs = new Set(usageData.map(u => u.ipAddress)).size;
    
    // Get peak usage day
    const peakDay = dailyUsage.reduce((max, day) => 
      day.count > max.count ? day : max, 
      { date: '', count: 0 }
    );

    return NextResponse.json({
      period,
      totalUsage,
      uniqueIPs,
      peakDay,
      dailyUsage,
      platformDistribution,
      startDate: startDate.toISOString(),
      endDate: now.toISOString()
    });

  } catch (error) {
    console.error('Error fetching license analytics:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function aggregateUsageByDay(usageData: any[]): { date: string; count: number }[] {
  const dailyMap = new Map<string, number>();
  
  usageData.forEach(usage => {
    const date = usage.createdAt.toISOString().split('T')[0];
    dailyMap.set(date, (dailyMap.get(date) || 0) + 1);
  });
  
  return Array.from(dailyMap.entries()).map(([date, count]) => ({
    date,
    count
  })).sort((a, b) => a.date.localeCompare(b.date));
}

function getPlatformDistribution(usageData: any[]): { platform: string; count: number; percentage: number }[] {
  const platformMap = new Map<string, number>();
  
  usageData.forEach(usage => {
    platformMap.set(usage.platform, (platformMap.get(usage.platform) || 0) + 1);
  });
  
  const total = usageData.length;
  
  return Array.from(platformMap.entries()).map(([platform, count]) => ({
    platform,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0
  })).sort((a, b) => b.count - a.count);
}