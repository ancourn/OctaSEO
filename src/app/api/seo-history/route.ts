import { NextRequest, NextResponse } from 'next/server'
import { rateLimitMiddleware } from '@/lib/rate-limiter'

// In-memory storage for demo purposes
// In production, this would be replaced with a database
const seoHistoryStorage = new Map<string, SEOHistoryEntry[]>()

interface SEOHistoryEntry {
  id: string
  userId: string
  contentId: string
  contentHash: string
  seoScore: number
  readability: number
  keywordDensity: number
  wordCount: number
  analysis: any
  timestamp: Date
  contentType: string
  keyword: string
}

interface CreateHistoryRequest {
  contentId: string
  contentHash: string
  seoScore: number
  readability: number
  keywordDensity: number
  wordCount: number
  analysis: any
  contentType: string
  keyword: string
}

// Generate content hash for deduplication
function generateContentHash(content: string): string {
  // Simple hash function for demo purposes
  let hash = 0
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return Math.abs(hash).toString()
}

// Get user ID from request (simplified)
function getUserId(request: NextRequest): string {
  const userType = request.headers.get('x-user-type') || 'default'
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'anonymous'
  return `${userType}_${ip}`
}

export async function GET(request: NextRequest) {
  // Apply rate limiting
  const rateLimitResult = await rateLimitMiddleware(request, 'seo-analysis')
  
  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      { error: rateLimitResult.error },
      { 
        status: rateLimitResult.status,
        headers: rateLimitResult.headers
      }
    )
  }

  try {
    const { searchParams } = new URL(request.url)
    const contentId = searchParams.get('contentId')
    const userId = getUserId(request)
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    let userHistory = seoHistoryStorage.get(userId) || []

    // Filter by contentId if provided
    if (contentId) {
      userHistory = userHistory.filter(entry => entry.contentId === contentId)
    }

    // Sort by timestamp (newest first)
    userHistory.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    // Apply pagination
    const paginatedHistory = userHistory.slice(offset, offset + limit)

    const response = NextResponse.json({
      history: paginatedHistory,
      total: userHistory.length,
      limit,
      offset,
      hasMore: offset + limit < userHistory.length
    })

    // Set rate limit headers
    Object.entries(rateLimitResult.headers || {}).forEach(([key, value]) => {
      response.headers.set(key, value as string)
    })

    return response

  } catch (error) {
    console.error('SEO History GET Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch SEO history' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  // Apply rate limiting
  const rateLimitResult = await rateLimitMiddleware(request, 'seo-analysis')
  
  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      { error: rateLimitResult.error },
      { 
        status: rateLimitResult.status,
        headers: rateLimitResult.headers
      }
    )
  }

  try {
    const body: CreateHistoryRequest = await request.json()
    const userId = getUserId(request)

    // Validate required fields
    if (!body.contentId || !body.seoScore || body.analysis === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: contentId, seoScore, analysis' },
        { status: 400 }
      )
    }

    // Generate content hash if not provided
    const contentHash = body.contentHash || generateContentHash(JSON.stringify(body.analysis))

    // Create history entry
    const historyEntry: SEOHistoryEntry = {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      contentId: body.contentId,
      contentHash,
      seoScore: body.seoScore,
      readability: body.readability || 0,
      keywordDensity: body.keywordDensity || 0,
      wordCount: body.wordCount || 0,
      analysis: body.analysis,
      timestamp: new Date(),
      contentType: body.contentType || 'unknown',
      keyword: body.keyword || ''
    }

    // Get existing history for this user
    let userHistory = seoHistoryStorage.get(userId) || []

    // Check if we already have an entry with the same content hash (prevent duplicates)
    const existingEntry = userHistory.find(entry => 
      entry.contentId === body.contentId && entry.contentHash === contentHash
    )

    if (existingEntry) {
      // Update existing entry instead of creating duplicate
      Object.assign(existingEntry, {
        seoScore: body.seoScore,
        readability: body.readability || 0,
        keywordDensity: body.keywordDensity || 0,
        wordCount: body.wordCount || 0,
        analysis: body.analysis,
        timestamp: new Date(),
        contentType: body.contentType || 'unknown',
        keyword: body.keyword || ''
      })
    } else {
      // Add new entry
      userHistory.push(historyEntry)
    }

    // Keep only the last 100 entries per user (prevent memory bloat)
    if (userHistory.length > 100) {
      userHistory = userHistory.slice(-100)
    }

    // Store updated history
    seoHistoryStorage.set(userId, userHistory)

    const response = NextResponse.json({
      success: true,
      entry: historyEntry,
      message: existingEntry ? 'History entry updated' : 'History entry created'
    })

    // Set rate limit headers
    Object.entries(rateLimitResult.headers || {}).forEach(([key, value]) => {
      response.headers.set(key, value as string)
    })

    return response

  } catch (error) {
    console.error('SEO History POST Error:', error)
    return NextResponse.json(
      { error: 'Failed to save SEO history' },
      { status: 500 }
    )
  }
}

// Helper function to get history statistics (for dashboard)
export async function getHistoryStats(userId: string) {
  const userHistory = seoHistoryStorage.get(userId) || []
  
  if (userHistory.length === 0) {
    return {
      totalAnalyses: 0,
      averageScore: 0,
      bestScore: 0,
      worstScore: 0,
      improvementTrend: 'stable',
      recentAnalyses: []
    }
  }

  const scores = userHistory.map(entry => entry.seoScore)
  const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length
  const bestScore = Math.max(...scores)
  const worstScore = Math.min(...scores)

  // Calculate improvement trend (compare last 3 with previous 3)
  const recentEntries = userHistory.slice(0, 3)
  const previousEntries = userHistory.slice(3, 6)
  
  let improvementTrend = 'stable'
  if (recentEntries.length > 0 && previousEntries.length > 0) {
    const recentAvg = recentEntries.reduce((sum, entry) => sum + entry.seoScore, 0) / recentEntries.length
    const previousAvg = previousEntries.reduce((sum, entry) => sum + entry.seoScore, 0) / previousEntries.length
    
    if (recentAvg > previousAvg + 5) improvementTrend = 'improving'
    else if (recentAvg < previousAvg - 5) improvementTrend = 'declining'
  }

  return {
    totalAnalyses: userHistory.length,
    averageScore: Math.round(averageScore),
    bestScore,
    worstScore,
    improvementTrend,
    recentAnalyses: userHistory.slice(0, 5)
  }
}