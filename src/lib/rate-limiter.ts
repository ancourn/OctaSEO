import { RateLimiterMemory } from 'rate-limiter-flexible'
import { NextRequest } from 'next/server'

// Rate limiting configuration
const RATE_LIMITS = {
  // Free users: 10 requests per minute, 50 per hour
  free: {
    points: 10,
    duration: 60, // 1 minute
  },
  // Premium users: 30 requests per minute, 150 per hour
  premium: {
    points: 30,
    duration: 60, // 1 minute
  },
  // Enterprise users: 100 requests per minute, 500 per hour
  enterprise: {
    points: 100,
    duration: 60, // 1 minute
  },
  // Default limits for unauthenticated users
  default: {
    points: 5,
    duration: 60, // 1 minute
  }
}

// Create rate limiters for different user types
const rateLimiters = {
  free: new RateLimiterMemory({
    points: RATE_LIMITS.free.points,
    duration: RATE_LIMITS.free.duration,
  }),
  premium: new RateLimiterMemory({
    points: RATE_LIMITS.premium.points,
    duration: RATE_LIMITS.premium.duration,
  }),
  enterprise: new RateLimiterMemory({
    points: RATE_LIMITS.enterprise.points,
    duration: RATE_LIMITS.enterprise.duration,
  }),
  default: new RateLimiterMemory({
    points: RATE_LIMITS.default.points,
    duration: RATE_LIMITS.default.duration,
  })
}

// AI cost tracking (in-memory for now, could be moved to database)
interface AICostTracker {
  [key: string]: {
    dailyUsage: number
    monthlyUsage: number
    lastReset: {
      daily: Date
      monthly: Date
    }
  }
}

const aiCostTracker: AICostTracker = {}

// Cost per request (estimated)
const AI_COST_PER_REQUEST = {
  'seo-analysis': 0.002, // $0.002 per request
  'keyword-research': 0.003, // $0.003 per request
  'technical-seo-audit': 0.002, // $0.002 per request
  'competitor-analysis': 0.004, // $0.004 per request (more complex)
}

// Reset counters if they've expired
function resetCountersIfNeeded(userId: string) {
  const now = new Date()
  const tracker = aiCostTracker[userId]
  
  if (!tracker) {
    aiCostTracker[userId] = {
      dailyUsage: 0,
      monthlyUsage: 0,
      lastReset: {
        daily: now,
        monthly: now,
      }
    }
    return
  }
  
  // Reset daily counter if it's a new day
  const lastDailyReset = tracker.lastReset.daily
  if (now.getDate() !== lastDailyReset.getDate() || 
      now.getMonth() !== lastDailyReset.getMonth() || 
      now.getFullYear() !== lastDailyReset.getFullYear()) {
    tracker.dailyUsage = 0
    tracker.lastReset.daily = now
  }
  
  // Reset monthly counter if it's a new month
  const lastMonthlyReset = tracker.lastReset.monthly
  if (now.getMonth() !== lastMonthlyReset.getMonth() || 
      now.getFullYear() !== lastMonthlyReset.getFullYear()) {
    tracker.monthlyUsage = 0
    tracker.lastReset.monthly = now
  }
}

export interface RateLimitResult {
  success: boolean
  remainingPoints: number
  msBeforeNext: number
  userType: string
  error?: string
}

export interface AICostResult {
  success: boolean
  dailyUsage: number
  monthlyUsage: number
  estimatedCost: number
  error?: string
}

// Get user type from request (simplified for now)
function getUserType(request: NextRequest): string {
  // In a real application, this would check authentication tokens,
  // user subscriptions, etc. For now, we'll use a simple header
  const userType = request.headers.get('x-user-type') || 'default'
  
  // Validate user type
  if (['free', 'premium', 'enterprise', 'default'].includes(userType)) {
    return userType
  }
  
  return 'default'
}

// Get user ID from request (simplified for now)
function getUserId(request: NextRequest): string {
  // In a real application, this would extract user ID from authentication
  // For now, we'll use IP address as a simple identifier
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'anonymous'
  return ip
}

// Check rate limit for a request
export async function checkRateLimit(request: NextRequest): Promise<RateLimitResult> {
  const userType = getUserType(request)
  const userId = getUserId(request)
  
  try {
    const limiter = rateLimiters[userType as keyof typeof rateLimiters] || rateLimiters.default
    
    const rateLimitResult = await limiter.consume(userId)
    
    return {
      success: true,
      remainingPoints: rateLimitResult.remainingPoints,
      msBeforeNext: rateLimitResult.msBeforeNext,
      userType,
    }
  } catch (rateLimitError) {
    const result = rateLimitResult as any
    
    return {
      success: false,
      remainingPoints: result.remainingPoints || 0,
      msBeforeNext: result.msBeforeNext || 0,
      userType,
      error: `Rate limit exceeded. Please wait ${Math.ceil(result.msBeforeNext / 1000)} seconds before trying again.`
    }
  }
}

// Track AI usage and costs
export async function trackAIUsage(
  request: NextRequest, 
  endpoint: keyof typeof AI_COST_PER_REQUEST
): Promise<AICostResult> {
  const userId = getUserId(request)
  const cost = AI_COST_PER_REQUEST[endpoint]
  
  resetCountersIfNeeded(userId)
  
  const tracker = aiCostTracker[userId]
  
  // Check if user has exceeded their limits (simplified)
  const userType = getUserType(request)
  const dailyLimits = {
    free: 100, // $1 per day
    premium: 500, // $5 per day
    enterprise: 2000, // $20 per day
    default: 20, // $0.20 per day
  }
  
  const dailyLimit = dailyLimits[userType as keyof typeof dailyLimits] || dailyLimits.default
  
  if (tracker.dailyUsage + cost > dailyLimit) {
    return {
      success: false,
      dailyUsage: tracker.dailyUsage,
      monthlyUsage: tracker.monthlyUsage,
      estimatedCost: cost,
      error: `Daily AI usage limit exceeded. Your limit is $${dailyLimit.toFixed(2)} per day.`
    }
  }
  
  // Track the usage
  tracker.dailyUsage += cost
  tracker.monthlyUsage += cost
  
  return {
    success: true,
    dailyUsage: tracker.dailyUsage,
    monthlyUsage: tracker.monthlyUsage,
    estimatedCost: cost,
  }
}

// Get current usage statistics
export function getUsageStats(userId: string) {
  resetCountersIfNeeded(userId)
  
  const tracker = aiCostTracker[userId]
  
  if (!tracker) {
    return {
      dailyUsage: 0,
      monthlyUsage: 0,
      dailyLimit: 0,
      monthlyLimit: 0,
    }
  }
  
  const userType = 'default' // In real app, get from user data
  const dailyLimits = {
    free: 100,
    premium: 500,
    enterprise: 2000,
    default: 20,
  }
  const monthlyLimits = {
    free: 2000,
    premium: 10000,
    enterprise: 50000,
    default: 500,
  }
  
  return {
    dailyUsage: tracker.dailyUsage,
    monthlyUsage: tracker.monthlyUsage,
    dailyLimit: dailyLimits[userType as keyof typeof dailyLimits] || dailyLimits.default,
    monthlyLimit: monthlyLimits[userType as keyof typeof monthlyLimits] || monthlyLimits.default,
  }
}

// Middleware function for Next.js API routes
export async function rateLimitMiddleware(request: NextRequest, endpoint: keyof typeof AI_COST_PER_REQUEST) {
  // Check rate limit
  const rateLimitResult = await checkRateLimit(request)
  
  if (!rateLimitResult.success) {
    return {
      allowed: false,
      error: rateLimitResult.error,
      status: 429,
      headers: {
        'X-RateLimit-Limit': RATE_LIMITS[rateLimitResult.userType as keyof typeof RATE_LIMITS]?.points || RATE_LIMITS.default.points,
        'X-RateLimit-Remaining': rateLimitResult.remainingPoints,
        'X-RateLimit-Reset': new Date(Date.now() + rateLimitResult.msBeforeNext).toISOString(),
        'Retry-After': Math.ceil(rateLimitResult.msBeforeNext / 1000).toString(),
      }
    }
  }
  
  // Track AI usage
  const costResult = await trackAIUsage(request, endpoint)
  
  if (!costResult.success) {
    return {
      allowed: false,
      error: costResult.error,
      status: 403,
      headers: {
        'X-AI-DailyUsage': costResult.dailyUsage.toString(),
        'X-AI-MonthlyUsage': costResult.monthlyUsage.toString(),
      }
    }
  }
  
  return {
    allowed: true,
    headers: {
      'X-RateLimit-Limit': RATE_LIMITS[rateLimitResult.userType as keyof typeof RATE_LIMITS]?.points || RATE_LIMITS.default.points,
      'X-RateLimit-Remaining': rateLimitResult.remainingPoints,
      'X-RateLimit-Reset': new Date(Date.now() + rateLimitResult.msBeforeNext).toISOString(),
      'X-AI-DailyUsage': costResult.dailyUsage.toString(),
      'X-AI-MonthlyUsage': costResult.monthlyUsage.toString(),
      'X-AI-RequestCost': costResult.estimatedCost.toString(),
    }
  }
}