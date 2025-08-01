import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Import from auth system (in a real app, this would be shared)
const users = new Map<string, any>();
const sessions = new Map<string, any>();

const PlanCheckSchema = z.object({
  sessionId: z.string(),
  feature: z.string(),
  action: z.enum(['check', 'use', 'get_limits']),
});

const UsageUpdateSchema = z.object({
  sessionId: z.string(),
  metric: z.enum(['analyses', 'keywords', 'competitors']),
  amount: z.number().min(1).default(1),
});

interface PlanLimits {
  analysesPerMonth: number;
  keywordsPerMonth: number;
  competitorsPerMonth: number;
  features: string[];
}

interface UsageStats {
  analysesThisMonth: number;
  keywordsResearched: number;
  competitorsAnalyzed: number;
  lastReset: string;
}

// Plan definitions
const PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    description: 'Perfect for getting started with basic SEO analysis',
    limits: {
      analysesPerMonth: 5,
      keywordsPerMonth: 10,
      competitorsPerMonth: 3,
      features: ['basic_analysis', 'simple_keywords', 'limited_competitors']
    } as PlanLimits,
    features: [
      'Basic content analysis',
      'Simple keyword suggestions',
      'Limited technical SEO checks',
      '1 competitor analysis',
      '5 analyses per month',
      'Community support'
    ]
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 29,
    description: 'Advanced SEO tools for growing businesses',
    limits: {
      analysesPerMonth: 100,
      keywordsPerMonth: 500,
      competitorsPerMonth: 50,
      features: ['advanced_analysis', 'keyword_clustering', 'gap_analysis', 'semantic_enrichment', 'competitive_intelligence', 'ai_assistant']
    } as PlanLimits,
    features: [
      'Unlimited content analysis',
      'Advanced keyword research',
      'Comprehensive technical SEO',
      'Unlimited competitor analysis',
      'Keyword clustering',
      'Gap analysis',
      'Semantic enrichment',
      'Competitive intelligence',
      'AI assistant',
      'Priority support'
    ]
  }
};

// Feature access mapping
const FEATURE_ACCESS = {
  basic_analysis: ['free', 'pro'],
  simple_keywords: ['free', 'pro'],
  limited_competitors: ['free', 'pro'],
  advanced_analysis: ['pro'],
  keyword_clustering: ['pro'],
  gap_analysis: ['pro'],
  semantic_enrichment: ['pro'],
  competitive_intelligence: ['pro'],
  ai_assistant: ['pro'],
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, ...data } = body;

    if (action === 'check_feature') {
      const validatedData = PlanCheckSchema.parse(data);
      
      const session = sessions.get(validatedData.sessionId);
      if (!session) {
        return NextResponse.json(
          { error: 'Invalid session' },
          { status: 401 }
        );
      }

      const user = users.get(session.userEmail);
      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      const hasAccess = FEATURE_ACCESS[validatedData.feature]?.includes(user.plan) || false;
      
      return NextResponse.json({
        hasAccess,
        userPlan: user.plan,
        feature: validatedData.feature,
        requiredPlan: FEATURE_ACCESS[validatedData.feature]?.find(plan => plan !== user.plan) || null
      });

    } else if (action === 'check_usage') {
      const validatedData = PlanCheckSchema.parse(data);
      
      const session = sessions.get(validatedData.sessionId);
      if (!session) {
        return NextResponse.json(
          { error: 'Invalid session' },
          { status: 401 }
        );
      }

      const user = users.get(session.userEmail);
      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      // Reset usage if month has changed
      resetUsageIfNeeded(user);

      const planLimits = PLANS[user.plan].limits;
      const usage = user.usage;
      
      let canUse = false;
      let remaining = 0;
      let currentUsage = 0;

      switch (validatedData.feature) {
        case 'analysis':
        case 'analyses':
          canUse = usage.analysesThisMonth < planLimits.analysesPerMonth;
          remaining = planLimits.analysesPerMonth - usage.analysesThisMonth;
          currentUsage = usage.analysesThisMonth;
          break;
        case 'keywords':
          canUse = usage.keywordsResearched < planLimits.keywordsPerMonth;
          remaining = planLimits.keywordsPerMonth - usage.keywordsResearched;
          currentUsage = usage.keywordsResearched;
          break;
        case 'competitors':
          canUse = usage.competitorsAnalyzed < planLimits.competitorsPerMonth;
          remaining = planLimits.competitorsPerMonth - usage.competitorsAnalyzed;
          currentUsage = usage.competitorsAnalyzed;
          break;
        default:
          canUse = true; // Features without usage limits
      }

      return NextResponse.json({
        canUse,
        remaining,
        currentUsage,
        limit: planLimits[`${validatedData.feature.replace('analysis', 'analyses')}PerMonth`] || null,
        userPlan: user.plan,
        feature: validatedData.feature
      });

    } else if (action === 'update_usage') {
      const validatedData = UsageUpdateSchema.parse(data);
      
      const session = sessions.get(validatedData.sessionId);
      if (!session) {
        return NextResponse.json(
          { error: 'Invalid session' },
          { status: 401 }
        );
      }

      const user = users.get(session.userEmail);
      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      // Reset usage if month has changed
      resetUsageIfNeeded(user);

      const planLimits = PLANS[user.plan].limits;
      let updated = false;
      let message = '';

      switch (validatedData.metric) {
        case 'analyses':
          if (user.usage.analysesThisMonth + validatedData.amount <= planLimits.analysesPerMonth) {
            user.usage.analysesThisMonth += validatedData.amount;
            updated = true;
            message = `Used ${validatedData.amount} analysis. ${planLimits.analysesPerMonth - user.usage.analysesThisMonth} remaining this month.`;
          } else {
            return NextResponse.json(
              { error: 'Usage limit exceeded for analyses this month' },
              { status: 429 }
            );
          }
          break;
        case 'keywords':
          if (user.usage.keywordsResearched + validatedData.amount <= planLimits.keywordsPerMonth) {
            user.usage.keywordsResearched += validatedData.amount;
            updated = true;
            message = `Researched ${validatedData.amount} keywords. ${planLimits.keywordsPerMonth - user.usage.keywordsResearched} remaining this month.`;
          } else {
            return NextResponse.json(
              { error: 'Usage limit exceeded for keyword research this month' },
              { status: 429 }
            );
          }
          break;
        case 'competitors':
          if (user.usage.competitorsAnalyzed + validatedData.amount <= planLimits.competitorsPerMonth) {
            user.usage.competitorsAnalyzed += validatedData.amount;
            updated = true;
            message = `Analyzed ${validatedData.amount} competitors. ${planLimits.competitorsPerMonth - user.usage.competitorsAnalyzed} remaining this month.`;
          } else {
            return NextResponse.json(
              { error: 'Usage limit exceeded for competitor analysis this month' },
              { status: 429 }
            );
          }
          break;
      }

      if (updated) {
        users.set(session.userEmail, user);
        return NextResponse.json({
          success: true,
          message,
          usage: user.usage,
          limits: planLimits
        });
      }

    } else if (action === 'upgrade_plan') {
      const { sessionId, newPlan } = data;
      
      if (!['free', 'pro'].includes(newPlan)) {
        return NextResponse.json(
          { error: 'Invalid plan' },
          { status: 400 }
        );
      }

      const session = sessions.get(sessionId);
      if (!session) {
        return NextResponse.json(
          { error: 'Invalid session' },
          { status: 401 }
        );
      }

      const user = users.get(session.userEmail);
      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      const oldPlan = user.plan;
      user.plan = newPlan;
      session.plan = newPlan;
      
      users.set(session.userEmail, user);
      sessions.set(sessionId, session);

      return NextResponse.json({
        success: true,
        message: `Upgraded from ${oldPlan} to ${newPlan}`,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          plan: user.plan,
        },
        limits: PLANS[newPlan].limits
      });

    } else {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('Plans error:', error);
    return NextResponse.json(
      { error: 'Plan operation failed' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    
    if (!sessionId) {
      // Return public plan information
      return NextResponse.json({
        plans: Object.values(PLANS).map(plan => ({
          id: plan.id,
          name: plan.name,
          price: plan.price,
          description: plan.description,
          features: plan.features,
          limits: plan.limits
        }))
      });
    }

    const session = sessions.get(sessionId);
    if (!session) {
      return NextResponse.json(
        { error: 'Invalid session' },
        { status: 401 }
      );
    }

    const user = users.get(session.userEmail);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Reset usage if month has changed
    resetUsageIfNeeded(user);

    return NextResponse.json({
      currentPlan: PLANS[user.plan],
      usage: user.usage,
      allPlans: Object.values(PLANS).map(plan => ({
        id: plan.id,
        name: plan.name,
        price: plan.price,
        description: plan.description,
        features: plan.features,
        limits: plan.limits
      }))
    });

  } catch (error) {
    console.error('Get plans error:', error);
    return NextResponse.json(
      { error: 'Failed to get plan information' },
      { status: 500 }
    );
  }
}

function resetUsageIfNeeded(user: any) {
  const now = new Date();
  const lastReset = new Date(user.usage.lastReset);
  
  // Reset if it's a new month
  if (now.getMonth() !== lastReset.getMonth() || now.getFullYear() !== lastReset.getFullYear()) {
    user.usage = {
      analysesThisMonth: 0,
      keywordsResearched: 0,
      competitorsAnalyzed: 0,
      lastReset: now.toISOString(),
    };
  }
}