import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { licenseKey, platform = 'web' } = await request.json();

    if (!licenseKey) {
      return NextResponse.json(
        { error: 'License key is required' },
        { status: 400 }
      );
    }

    // Validate license key format
    if (!isValidLicenseFormat(licenseKey)) {
      return NextResponse.json({
        isValid: false,
        status: 'invalid',
        message: 'Invalid license key format'
      });
    }

    // Check database for license
    const license = await db.license.findUnique({
      where: { key: licenseKey },
      include: {
        user: true,
        usage: {
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      }
    });

    if (!license) {
      return NextResponse.json({
        isValid: false,
        status: 'not_found',
        message: 'License key not found'
      });
    }

    // Check if license is expired
    if (license.expiresAt && new Date() > license.expiresAt) {
      return NextResponse.json({
        isValid: false,
        status: 'expired',
        message: 'License has expired'
      });
    }

    // Check if license is revoked
    if (license.status === 'revoked') {
      return NextResponse.json({
        isValid: false,
        status: 'revoked',
        message: 'License has been revoked'
      });
    }

    // Check platform restrictions
    if (license.platformRestrictions) {
      try {
        const platforms = JSON.parse(license.platformRestrictions);
        if (!platforms.includes(platform)) {
          return NextResponse.json({
            isValid: false,
            status: 'platform_restricted',
            message: 'License not valid for this platform'
          });
        }
      } catch (error) {
        console.error('Error parsing platform restrictions:', error);
      }
    }

    // Check usage limits
    const usageCount = await db.licenseUsage.count({
      where: {
        licenseId: license.id,
        createdAt: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
        }
      }
    });

    if (license.dailyLimit && usageCount >= license.dailyLimit) {
      return NextResponse.json({
        isValid: false,
        status: 'limit_exceeded',
        message: 'Daily usage limit exceeded'
      });
    }

    // Record usage
    await db.licenseUsage.create({
      data: {
        licenseId: license.id,
        platform,
        ipAddress: getClientIP(request),
        userAgent: request.headers.get('user-agent') || '',
        metadata: {
          timestamp: new Date().toISOString(),
          endpoint: '/api/auth/validate-license'
        }
      }
    });

    // Update last used timestamp
    await db.license.update({
      where: { id: license.id },
      data: { lastUsedAt: new Date() }
    });

    // Return license validation result
    const features = license.features ? JSON.parse(license.features) : [];
    
    return NextResponse.json({
      isValid: true,
      status: license.status,
      tier: license.tier,
      features: features,
      expiresAt: license.expiresAt,
      user: {
        id: license.user.id,
        email: license.user.email,
        name: license.user.name
      },
      usage: {
        dailyCount: usageCount,
        dailyLimit: license.dailyLimit,
        totalUsage: license.usageCount
      }
    });

  } catch (error) {
    console.error('License validation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function isValidLicenseFormat(key: string): boolean {
  // Basic license key format validation
  // Example: SEOAI-XXXX-XXXX-XXXX-XXXX where X is alphanumeric
  const licenseRegex = /^SEOAI-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
  return licenseRegex.test(key);
}

function getClientIP(request: NextRequest): string {
  // Get client IP from request headers
  const forwarded = request.headers.get('x-forwarded-for');
  const real = request.headers.get('x-real-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (real) {
    return real;
  }
  
  return 'unknown';
}