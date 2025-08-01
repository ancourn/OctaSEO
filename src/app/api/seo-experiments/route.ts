import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/seo-experiments - Get all experiments
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');
    const type = searchParams.get('type');

    const whereClause: any = {};
    
    if (userId) whereClause.userId = userId;
    if (status) whereClause.status = status;
    if (type) whereClause.type = type;

    const experiments = await db.seoExperiment.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true
          }
        },
        variations: {
          include: {
            results: {
              orderBy: { createdAt: 'desc' },
              take: 10
            }
          }
        },
        results: {
          orderBy: { createdAt: 'desc' },
          take: 20
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(experiments);
  } catch (error) {
    console.error('Error fetching experiments:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/seo-experiments - Create new experiment
export async function POST(request: NextRequest) {
  try {
    const {
      userId,
      name,
      description,
      type,
      hypothesis,
      targetMetric,
      baselineValue,
      expectedImprovement,
      variations,
      duration,
      autoOptimize
    } = await request.json();

    if (!userId || !name || !type || !hypothesis || !targetMetric) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create experiment
    const experiment = await db.seoExperiment.create({
      data: {
        userId,
        name,
        description,
        type,
        hypothesis,
        targetMetric,
        baselineValue,
        expectedImprovement,
        duration: duration ? new Date(duration) : null,
        autoOptimize: autoOptimize || false,
        status: 'draft'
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

    // Create variations if provided
    if (variations && variations.length > 0) {
      const variationData = variations.map((variation: any, index: number) => ({
        experimentId: experiment.id,
        name: variation.name || `Variation ${index + 1}`,
        description: variation.description || '',
        changes: JSON.stringify(variation.changes || {}),
        isControl: index === 0,
        weight: variation.weight || (100 / variations.length)
      }));

      await db.seoExperimentVariation.createMany({
        data: variationData
      });
    }

    return NextResponse.json(experiment, { status: 201 });
  } catch (error) {
    console.error('Error creating experiment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}