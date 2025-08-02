import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/licenses - Get all licenses (admin only)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const tier = searchParams.get('tier');
    const status = searchParams.get('status');

    const whereClause: any = {};
    
    if (userId) whereClause.userId = userId;
    if (tier) whereClause.tier = tier;
    if (status) whereClause.status = status;

    const licenses = await db.license.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true
          }
        },
        usage: {
          orderBy: { createdAt: 'desc' },
          take: 5
        },
        _count: {
          select: {
            usage: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(licenses);
  } catch (error) {
    console.error('Error fetching licenses:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/licenses - Create new license
export async function POST(request: NextRequest) {
  try {
    const {
      userId,
      tier,
      features = [],
      platformRestrictions = [],
      dailyLimit,
      monthlyLimit,
      expiresAt,
      metadata
    } = await request.json();

    if (!userId || !tier) {
      return NextResponse.json(
        { error: 'User ID and tier are required' },
        { status: 400 }
      );
    }

    // Generate unique license key
    const licenseKey = generateLicenseKey();

    // Create license
    const license = await db.license.create({
      data: {
        key: licenseKey,
        userId,
        tier,
        features: JSON.stringify(features),
        platformRestrictions: JSON.stringify(platformRestrictions),
        dailyLimit,
        monthlyLimit,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
        metadata: JSON.stringify(metadata || {})
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true
          }
        }
      }
    });

    return NextResponse.json(license, { status: 201 });
  } catch (error) {
    console.error('Error creating license:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function generateLicenseKey(): string {
  // Generate license key in format: SEOAI-XXXX-XXXX-XXXX-XXXX
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'SEOAI-';
  
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    if (i < 3) result += '-';
  }
  
  return result;
}