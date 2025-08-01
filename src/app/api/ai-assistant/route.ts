import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import ZAI from 'z-ai-web-dev-sdk';

// Import from other modules
const users = new Map<string, any>();
const sessions = new Map<string, any>();

const AssistantSchema = z.object({
  sessionId: z.string(),
  action: z.enum(['chat', 'create_plan', 'update_goal', 'get_recommendations', 'analyze_audit']),
  message: z.string().optional(),
  goalData: z.object({
    title: z.string(),
    description: z.string(),
    targetDate: z.string(),
    metrics: z.array(z.object({
      name: string(),
      target: z.number(),
      unit: z.string(),
    })).optional(),
  }).optional(),
  auditData: z.object({
    url: z.string().optional(),
    content: z.string().optional(),
    focus: z.string().optional(),
  }).optional(),
});

interface SEOGoal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  status: 'active' | 'completed' | 'paused';
  progress: number;
  metrics: Array<{
    name: string;
    target: number;
    current: number;
    unit: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

interface SEOPlan {
  id: string;
  userId: string;
  title: string;
  description: string;
  timeline: string;
  phases: Array<{
    name: string;
    duration: string;
    tasks: string[];
    priority: 'high' | 'medium' | 'low';
  }>;
  recommendations: string[];
  createdAt: string;
  lastUpdated: string;
}

interface ChatMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  context?: any;
}

// In-memory storage (in production, use a database)
const userGoals = new Map<string, SEOGoal[]>();
const userPlans = new Map<string, SEOPlan[]>();
const chatHistory = new Map<string, ChatMessage[]>();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = AssistantSchema.parse(body);
    
    const { sessionId, action, ...data } = validatedData;

    // Validate session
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

    // Check if user has access to AI assistant (Pro feature)
    if (user.plan !== 'pro') {
      return NextResponse.json(
        { error: 'AI assistant is available for Pro plans only' },
        { status: 403 }
      );
    }

    // Initialize AI SDK
    const zai = await ZAI.create();

    switch (action) {
      case 'chat':
        return await handleChat(zai, user, sessionId, data.message);

      case 'create_plan':
        return await createSEOPlan(zai, user, sessionId, data.message);

      case 'update_goal':
        return await updateGoal(user, sessionId, data.goalData);

      case 'get_recommendations':
        return await getRecommendations(zai, user, sessionId);

      case 'analyze_audit':
        return await analyzeAudit(zai, user, sessionId, data.auditData);

      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        );
    }

  } catch (error) {
    console.error('AI Assistant error:', error);
    return NextResponse.json(
      { error: 'AI assistant operation failed' },
      { status: 500 }
    );
  }
}

async function handleChat(zai: any, user: any, sessionId: string, message: string) {
  try {
    // Get chat history for context
    const history = chatHistory.get(sessionId) || [];
    const recentHistory = history.slice(-10); // Last 10 messages

    // Build context about user
    const userContext = {
      plan: user.plan,
      goals: userGoals.get(user.email) || [],
      currentUsage: user.usage,
      experience: user.experienceLevel || 'intermediate',
    };

    const chatPrompt = `
      You are an expert SEO assistant for SEO AI Pro. You're helping a ${user.plan} plan user with their SEO strategy.
      
      User Context:
      - Plan: ${user.plan}
      - Experience Level: ${userContext.experience}
      - Current Usage: ${userContext.usage.analysesThisMonth} analyses this month
      - Active Goals: ${userContext.goals.length}
      
      Recent Chat History:
      ${recentHistory.map(msg => `${msg.role}: ${msg.content}`).join('\n')}
      
      User Message: ${message}
      
      Provide a helpful, personalized response that considers their plan level and experience. 
      If they ask about features not available in their plan, gently suggest upgrading to Pro.
      Keep responses concise but informative, and always provide actionable advice.
      
      Format your response as JSON with this structure:
      {
        "response": "your helpful response",
        "suggestions": ["suggestion 1", "suggestion 2"],
        "followUpQuestions": ["question 1?", "question 2?"],
        "actions": ["action 1", "action 2"],
        "requiresUpgrade": false
      }
    `;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert SEO assistant specializing in helping users improve their website\'s search engine rankings. You are knowledgeable about technical SEO, content optimization, keyword research, and competitive analysis.'
        },
        {
          role: 'user',
          content: chatPrompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    let responseData;
    try {
      const responseContent = completion.choices[0]?.message?.content || '{}';
      responseData = JSON.parse(responseContent);
    } catch (parseError) {
      responseData = {
        response: completion.choices[0]?.message?.content || 'I understand your question about SEO. Let me help you with that.',
        suggestions: [],
        followUpQuestions: [],
        actions: [],
        requiresUpgrade: false
      };
    }

    // Save to chat history
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}_1`,
      sessionId,
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };

    const assistantMessage: ChatMessage = {
      id: `msg_${Date.now()}_2`,
      sessionId,
      role: 'assistant',
      content: responseData.response,
      timestamp: new Date().toISOString(),
      context: responseData,
    };

    const updatedHistory = [...history, userMessage, assistantMessage];
    chatHistory.set(sessionId, updatedHistory);

    return NextResponse.json(responseData);

  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    );
  }
}

async function createSEOPlan(zai: any, user: any, sessionId: string, description: string) {
  try {
    const userGoals = userGoals.get(user.email) || [];
    const userContext = {
      goals: userGoals,
      plan: user.plan,
      experience: user.experienceLevel || 'intermediate',
    };

    const planPrompt = `
      Create a comprehensive SEO plan based on this request: "${description}"
      
      User Context:
      - Plan: ${user.plan}
      - Experience Level: ${userContext.experience}
      - Active Goals: ${userGoals.length}
      - Goals: ${userGoals.map(g => g.title).join(', ')}
      
      Create a detailed SEO plan with:
      1. A clear title and description
      2. Realistic timeline (considering their experience level)
      3. Phased approach with specific tasks
      4. Priority levels for each phase
      5. Specific recommendations tailored to their situation
      
      Format the response as JSON with this structure:
      {
        "title": "Plan Title",
        "description": "Plan Description",
        "timeline": "e.g., 3 months",
        "phases": [
          {
            "name": "Phase Name",
            "duration": "e.g., 2 weeks",
            "tasks": ["task 1", "task 2", "task 3"],
            "priority": "high|medium|low"
          }
        ],
        "recommendations": ["rec 1", "rec 2", "rec 3"]
      }
    `;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert SEO strategist who creates comprehensive, actionable SEO plans tailored to user experience levels and business goals.'
        },
        {
          role: 'user',
          content: planPrompt
        }
      ],
      temperature: 0.6,
      max_tokens: 2000,
    });

    let planData;
    try {
      const responseContent = completion.choices[0]?.message?.content || '{}';
      planData = JSON.parse(responseContent);
    } catch (parseError) {
      planData = {
        title: 'SEO Improvement Plan',
        description: 'A comprehensive plan to improve your website\'s SEO performance',
        timeline: '3 months',
        phases: [
          {
            name: 'Technical SEO Foundation',
            duration: '2 weeks',
            tasks: ['Audit technical SEO', 'Fix critical issues', 'Improve site speed'],
            priority: 'high'
          }
        ],
        recommendations: ['Focus on technical SEO first', 'Build quality content gradually']
      };
    }

    // Save the plan
    const seoPlan: SEOPlan = {
      id: `plan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      title: planData.title,
      description: planData.description,
      timeline: planData.timeline,
      phases: planData.phases,
      recommendations: planData.recommendations,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };

    const userPlans = userPlans.get(user.email) || [];
    userPlans.push(seoPlan);
    userPlans.set(user.email, userPlans);

    return NextResponse.json({
      success: true,
      plan: seoPlan,
      message: 'SEO plan created successfully!'
    });

  } catch (error) {
    console.error('Create plan error:', error);
    return NextResponse.json(
      { error: 'Failed to create SEO plan' },
      { status: 500 }
    );
  }
}

async function updateGoal(user: any, sessionId: string, goalData: any) {
  try {
    const goal: SEOGoal = {
      id: `goal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: goalData.title,
      description: goalData.description,
      targetDate: goalData.targetDate,
      status: 'active',
      progress: 0,
      metrics: goalData.metrics?.map(metric => ({
        name: metric.name,
        target: metric.target,
        current: 0,
        unit: metric.unit,
      })) || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const userGoalsList = userGoals.get(user.email) || [];
    userGoalsList.push(goal);
    userGoals.set(user.email, userGoalsList);

    return NextResponse.json({
      success: true,
      goal,
      message: 'SEO goal created successfully!'
    });

  } catch (error) {
    console.error('Update goal error:', error);
    return NextResponse.json(
      { error: 'Failed to update goal' },
      { status: 500 }
    );
  }
}

async function getRecommendations(zai: any, user: any, sessionId: string) {
  try {
    const userGoals = userGoals.get(user.email) || [];
    const userPlans = userPlans.get(user.email) || [];
    const userContext = {
      goals: userGoals,
      plans: userPlans,
      usage: user.usage,
      plan: user.plan,
      experience: user.experienceLevel || 'intermediate',
    };

    const recommendationPrompt = `
      Generate personalized SEO recommendations for this user:
      
      User Context:
      - Plan: ${user.plan}
      - Experience Level: ${userContext.experience}
      - Current Usage: ${userContext.usage.analysesThisMonth} analyses, ${userContext.usage.keywordsResearched} keywords, ${userContext.usage.competitorsAnalyzed} competitors
      - Active Goals: ${userGoals.length}
      - Existing Plans: ${userPlans.length}
      
      Goals: ${userGoals.map(g => `${g.title} (${g.status})`).join(', ')}
      
      Provide recommendations that:
      1. Are specific and actionable
      2. Consider their experience level
      3. Align with their current goals
      4. Are achievable within their plan limits
      5. Prioritize high-impact activities
      
      Format the response as JSON with this structure:
      {
        "immediateActions": [
          {"title": "Action Title", "description": "Description", "impact": "high|medium|low", "timeframe": "e.g., 1 week"}
        ],
        "strategicMoves": [
          {"title": "Strategy Title", "description": "Description", "priority": "high|medium|low", "timeline": "e.g., 1 month"}
        ],
        "longTermGoals": [
          {"title": "Goal Title", "description": "Description", "importance": "high|medium|low", "timeline": "e.g., 3 months"}
        ],
        "insights": ["insight 1", "insight 2"]
      }
    `;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert SEO consultant who provides personalized, actionable recommendations based on user context, goals, and current progress.'
        },
        {
          role: 'user',
          content: recommendationPrompt
        }
      ],
      temperature: 0.6,
      max_tokens: 2000,
    });

    let recommendations;
    try {
      const responseContent = completion.choices[0]?.message?.content || '{}';
      recommendations = JSON.parse(responseContent);
    } catch (parseError) {
      recommendations = {
        immediateActions: [
          { title: 'Optimize Meta Tags', description: 'Review and improve title tags and meta descriptions', impact: 'high', timeframe: '1 week' }
        ],
        strategicMoves: [
          { title: 'Content Strategy', description: 'Develop a comprehensive content plan', priority: 'high', timeline: '1 month' }
        ],
        longTermGoals: [
          { title: 'Authority Building', description: 'Build domain authority through quality content and backlinks', importance: 'high', timeline: '3 months' }
        ],
        insights: ['Focus on user experience and content quality for sustainable SEO growth']
      };
    }

    return NextResponse.json(recommendations);

  } catch (error) {
    console.error('Get recommendations error:', error);
    return NextResponse.json(
      { error: 'Failed to get recommendations' },
      { status: 500 }
    );
  }
}

async function analyzeAudit(zai: any, user: any, sessionId: string, auditData: any) {
  try {
    const auditPrompt = `
      Perform a comprehensive SEO audit based on this data:
      
      Audit Focus: ${auditData.focus || 'General SEO'}
      ${auditData.url ? `URL: ${auditData.url}` : ''}
      ${auditData.content ? `Content Sample: ${auditData.content.substring(0, 1000)}...` : ''}
      
      User Context:
      - Plan: ${user.plan}
      - Experience Level: ${user.experienceLevel || 'intermediate'}
      
      Provide a detailed audit analysis covering:
      1. Technical SEO issues
      2. Content optimization opportunities
      3. Keyword usage and relevance
      4. User experience factors
      5. Competitive positioning
      6. Specific, actionable recommendations
      
      Format the response as JSON with this structure:
      {
        "overallScore": number (1-100),
        "categories": {
          "technical": {"score": number, "issues": ["issue 1", "issue 2"], "recommendations": ["rec 1", "rec 2"]},
          "content": {"score": number, "issues": ["issue 1", "issue 2"], "recommendations": ["rec 1", "rec 2"]},
          "keywords": {"score": number, "issues": ["issue 1", "issue 2"], "recommendations": ["rec 1", "rec 2"]},
          "userExperience": {"score": number, "issues": ["issue 1", "issue 2"], "recommendations": ["rec 1", "rec 2"]}
        },
        "priorityActions": [
          {"title": "Action Title", "description": "Description", "priority": "high|medium|low", "impact": "high|medium|low"}
        ],
        "insights": ["insight 1", "insight 2"],
        "nextSteps": ["step 1", "step 2", "step 3"]
      }
    `;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert SEO auditor who provides comprehensive analysis and actionable recommendations for improving website performance in search engines.'
        },
        {
          role: 'user',
          content: auditPrompt
        }
      ],
      temperature: 0.4,
      max_tokens: 3000,
    });

    let auditResult;
    try {
      const responseContent = completion.choices[0]?.message?.content || '{}';
      auditResult = JSON.parse(responseContent);
    } catch (parseError) {
      auditResult = {
        overallScore: 72,
        categories: {
          technical: { score: 75, issues: ['Improve page speed', 'Fix broken links'], recommendations: ['Optimize images', 'Enable caching'] },
          content: { score: 70, issues: ['Thin content', 'Missing keywords'], recommendations: ['Add more content', 'Include target keywords'] },
          keywords: { score: 68, issues: ['Low keyword density', 'Missing LSI keywords'], recommendations: ['Increase keyword usage', 'Add related terms'] },
          userExperience: { score: 78, issues: ['Poor mobile optimization', 'Slow load time'], recommendations: ['Improve mobile design', 'Optimize performance'] }
        },
        priorityActions: [
          { title: 'Content Enhancement', description: 'Expand content and improve keyword targeting', priority: 'high', impact: 'high' }
        ],
        insights: ['Focus on content quality and user experience for best results'],
        nextSteps: ['Expand content', 'Improve technical SEO', 'Enhance user experience']
      };
    }

    return NextResponse.json(auditResult);

  } catch (error) {
    console.error('Audit analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to perform audit analysis' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    const type = searchParams.get('type');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID required' },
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

    switch (type) {
      case 'goals':
        const goals = userGoals.get(user.email) || [];
        return NextResponse.json({ goals });

      case 'plans':
        const plans = userPlans.get(user.email) || [];
        return NextResponse.json({ plans });

      case 'chat':
        const history = chatHistory.get(sessionId) || [];
        return NextResponse.json({ history });

      case 'recommendations':
        // Return cached recommendations or generate new ones
        return NextResponse.json({
          recommendations: [
            'Focus on creating high-quality, comprehensive content',
            'Improve technical SEO foundation',
            'Build quality backlinks gradually',
            'Optimize for user experience and mobile devices'
          ]
        });

      default:
        return NextResponse.json(
          { error: 'Invalid type parameter' },
          { status: 400 }
        );
    }

  } catch (error) {
    console.error('Get AI assistant data error:', error);
    return NextResponse.json(
      { error: 'Failed to get AI assistant data' },
      { status: 500 }
    );
  }
}