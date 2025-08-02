import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// In-memory user storage (in production, use a database)
const users = new Map<string, any>();
const sessions = new Map<string, any>();

const UserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  company: z.string().optional(),
  plan: z.enum(['free', 'pro']).default('free'),
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  plan: 'free' | 'pro';
  createdAt: string;
  lastLoginAt?: string;
  usage: {
    analysesThisMonth: number;
    keywordsResearched: number;
    competitorsAnalyzed: number;
    lastReset: string;
  };
}

interface Session {
  id: string;
  userId: string;
  userEmail: string;
  plan: 'free' | 'pro';
  createdAt: string;
  expiresAt: string;
  isActive: boolean;
}

// Plan limits
const PLAN_LIMITS = {
  free: {
    analysesPerMonth: 5,
    keywordsPerMonth: 10,
    competitorsPerMonth: 3,
    features: ['basic_analysis', 'simple_keywords', 'limited_competitors']
  },
  pro: {
    analysesPerMonth: 100,
    keywordsPerMonth: 500,
    competitorsPerMonth: 50,
    features: ['advanced_analysis', 'keyword_clustering', 'gap_analysis', 'semantic_enrichment', 'competitive_intelligence', 'ai_assistant']
  }
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, ...data } = body;

    if (action === 'register') {
      const validatedData = UserSchema.parse(data);
      
      // Check if user already exists
      if (users.has(validatedData.email)) {
        return NextResponse.json(
          { error: 'User with this email already exists' },
          { status: 400 }
        );
      }

      // Create new user
      const user: User = {
        id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        email: validatedData.email,
        name: validatedData.name,
        company: validatedData.company,
        plan: validatedData.plan,
        createdAt: new Date().toISOString(),
        usage: {
          analysesThisMonth: 0,
          keywordsResearched: 0,
          competitorsAnalyzed: 0,
          lastReset: new Date().toISOString(),
        }
      };

      // Hash password (in production, use bcrypt)
      const hashedPassword = `hashed_${validatedData.password}`;
      
      users.set(validatedData.email, {
        ...user,
        password: hashedPassword
      });

      // Create session
      const session = createSession(user);
      
      return NextResponse.json({
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          plan: user.plan,
        },
        session: {
          id: session.id,
          expiresAt: session.expiresAt,
        }
      });

    } else if (action === 'login') {
      const validatedData = LoginSchema.parse(data);
      
      const user = users.get(validatedData.email);
      if (!user || user.password !== `hashed_${validatedData.password}`) {
        return NextResponse.json(
          { error: 'Invalid email or password' },
          { status: 401 }
        );
      }

      // Update last login
      user.lastLoginAt = new Date().toISOString();
      users.set(validatedData.email, user);

      // Create session
      const session = createSession(user);
      
      return NextResponse.json({
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          plan: user.plan,
        },
        session: {
          id: session.id,
          expiresAt: session.expiresAt,
        }
      });

    } else if (action === 'logout') {
      const { sessionId } = data;
      
      if (sessionId && sessions.has(sessionId)) {
        sessions.delete(sessionId);
      }
      
      return NextResponse.json({ success: true });

    } else if (action === 'verify') {
      const { sessionId } = data;
      
      if (!sessionId || !sessions.has(sessionId)) {
        return NextResponse.json(
          { error: 'Invalid session' },
          { status: 401 }
        );
      }

      const session = sessions.get(sessionId);
      
      // Check if session is expired
      if (new Date() > new Date(session.expiresAt)) {
        sessions.delete(sessionId);
        return NextResponse.json(
          { error: 'Session expired' },
          { status: 401 }
        );
      }

      const user = users.get(session.userEmail);
      if (!user) {
        sessions.delete(sessionId);
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          plan: user.plan,
        },
        session: {
          id: session.id,
          expiresAt: session.expiresAt,
        }
      });

    } else {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}

function createSession(user: User): Session {
  const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
  
  const session: Session = {
    id: sessionId,
    userId: user.id,
    userEmail: user.email,
    plan: user.plan,
    createdAt: new Date().toISOString(),
    expiresAt: expiresAt.toISOString(),
    isActive: true,
  };
  
  sessions.set(sessionId, session);
  return session;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    
    if (!sessionId || !sessions.has(sessionId)) {
      return NextResponse.json(
        { error: 'Invalid session' },
        { status: 401 }
      );
    }

    const session = sessions.get(sessionId);
    const user = users.get(session.userEmail);
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Return user data with usage info
    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        company: user.company,
        plan: user.plan,
        createdAt: user.createdAt,
        lastLoginAt: user.lastLoginAt,
        usage: user.usage,
        limits: PLAN_LIMITS[user.plan],
      }
    });

  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { error: 'Failed to get user data' },
      { status: 500 }
    );
  }
}