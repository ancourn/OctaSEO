import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/seo-experiments/[id] - Get specific experiment
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const experiment = await db.seoExperiment.findUnique({
      where: { id: params.id },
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
              take: 50
            }
          }
        },
        results: {
          orderBy: { createdAt: 'desc' },
          take: 100
        }
      }
    });

    if (!experiment) {
      return NextResponse.json(
        { error: 'Experiment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(experiment);
  } catch (error) {
    console.error('Error fetching experiment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/seo-experiments/[id] - Update experiment
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const {
      name,
      description,
      status,
      hypothesis,
      targetMetric,
      baselineValue,
      expectedImprovement,
      duration,
      autoOptimize
    } = await request.json();

    const experiment = await db.seoExperiment.update({
      where: { id: params.id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(status && { status }),
        ...(hypothesis && { hypothesis }),
        ...(targetMetric && { targetMetric }),
        ...(baselineValue !== undefined && { baselineValue }),
        ...(expectedImprovement !== undefined && { expectedImprovement }),
        ...(duration && { duration: new Date(duration) }),
        ...(autoOptimize !== undefined && { autoOptimize }),
        ...(status === 'running' && { startedAt: new Date() }),
        ...(status === 'completed' && { completedAt: new Date() }),
        updatedAt: new Date()
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true
          }
        },
        variations: true,
        results: {
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      }
    });

    return NextResponse.json(experiment);
  } catch (error) {
    console.error('Error updating experiment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/seo-experiments/[id] - Delete experiment
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.seoExperiment.delete({
      where: { id: params.id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting experiment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}