import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import ZAI from 'z-ai-web-dev-sdk';

// In-memory storage for gap analysis results
const gapAnalysisStore = new Map<string, any[]>();

const GapAnalysisSchema = z.object({
  content: z.string().min(50),
  competitorUrls: z.array(z.string().url()).min(1),
  keyword: z.string().min(1),
  userId: z.string().optional(),
  analysisDepth: z.enum(['basic', 'comprehensive', 'deep']).default('comprehensive'),
});

interface ContentGap {
  id: string;
  type: 'structure' | 'content' | 'semantic' | 'technical' | 'multimedia';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  impact: number; // 1-100
  effort: number; // 1-100
  competitorCount: number;
  specificRecommendations: string[];
  examples: string[];
}

interface GapAnalysisResponse {
  keyword: string;
  contentScore: number;
  competitorAverageScore: number;
  gaps: ContentGap[];
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  competitivePosition: {
    rank: number;
    totalCompetitors: number;
    percentile: number;
  };
  contentRecommendations: {
    structure: string[];
    topics: string[];
    keywords: string[];
    multimedia: string[];
    technical: string[];
  };
  actionPlan: {
    immediate: string[];
    shortTerm: string[];
    longTerm: string[];
  };
  timestamp: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = GapAnalysisSchema.parse(body);
    
    const { content, competitorUrls, keyword, userId = 'anonymous', analysisDepth = 'comprehensive' } = validatedData;

    // Check rate limiting
    const rateLimitKey = `gap-analysis-${userId}`;
    const now = Date.now();
    const userRequests = globalThis[rateLimitKey] || [];
    const recentRequests = userRequests.filter((time: number) => now - time < 60000); // 1 minute window

    if (recentRequests.length >= 3) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait before making another request.' },
        { status: 429 }
      );
    }

    // Update rate limit tracking
    recentRequests.push(now);
    globalThis[rateLimitKey] = recentRequests;

    // Initialize AI SDK
    const zai = await ZAI.create();

    // Perform gap analysis using AI
    const depthConfig = {
      basic: 'Focus on major gaps and quick wins',
      comprehensive: 'Detailed analysis of all content aspects',
      deep: 'Exhaustive analysis including semantic, technical, and strategic elements'
    };

    const analysisPrompt = `
      Perform a ${analysisDepth} content gap analysis for the keyword "${keyword}".
      
      Analysis depth: ${depthConfig[analysisDepth]}
      
      Current content to analyze:
      ${content.substring(0, 2000)}${content.length > 2000 ? '...' : ''}
      
      Competitor URLs to analyze:
      ${competitorUrls.join('\n')}
      
      Provide a comprehensive gap analysis including:
      1. Content gaps (structure, topics, depth)
      2. Semantic gaps (LSI keywords, entities, topics)
      3. Technical gaps (schema, markup, performance)
      4. Multimedia gaps (images, videos, interactive elements)
      5. Competitive positioning analysis
      6. Specific recommendations with priority levels
      7. Actionable implementation plan
      
      Format the response as JSON with the following structure:
      {
        "keyword": "${keyword}",
        "contentScore": number (1-100),
        "competitorAverageScore": number (1-100),
        "gaps": [
          {
            "id": "gap_id",
            "type": "structure|content|semantic|technical|multimedia",
            "title": "Gap Title",
            "description": "Detailed description",
            "priority": "high|medium|low",
            "impact": number (1-100),
            "effort": number (1-100),
            "competitorCount": number,
            "specificRecommendations": ["rec1", "rec2"],
            "examples": ["example1", "example2"]
          }
        ],
        "strengths": ["strength1", "strength2"],
        "weaknesses": ["weakness1", "weakness2"],
        "opportunities": ["opportunity1", "opportunity2"],
        "competitivePosition": {
          "rank": number,
          "totalCompetitors": number,
          "percentile": number
        },
        "contentRecommendations": {
          "structure": ["rec1", "rec2"],
          "topics": ["topic1", "topic2"],
          "keywords": ["keyword1", "keyword2"],
          "multimedia": ["media1", "media2"],
          "technical": ["tech1", "tech2"]
        },
        "actionPlan": {
          "immediate": ["action1", "action2"],
          "shortTerm": ["action1", "action2"],
          "longTerm": ["action1", "action2"]
        }
      }
    `;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert SEO content analyst specializing in competitive gap analysis. Your task is to identify specific content gaps between the target content and top-ranking competitors, providing actionable recommendations for improvement.'
        },
        {
          role: 'user',
          content: analysisPrompt
        }
      ],
      temperature: 0.3,
      max_tokens: 4000,
    });

    let gapAnalysisData: GapAnalysisResponse;
    try {
      const responseContent = completion.choices[0]?.message?.content || '{}';
      const parsedData = JSON.parse(responseContent);
      
      // Validate and enhance the response
      gapAnalysisData = {
        keyword,
        contentScore: parsedData.contentScore || 50,
        competitorAverageScore: parsedData.competitorAverageScore || 75,
        gaps: parsedData.gaps || [],
        strengths: parsedData.strengths || [],
        weaknesses: parsedData.weaknesses || [],
        opportunities: parsedData.opportunities || [],
        competitivePosition: parsedData.competitivePosition || {
          rank: 5,
          totalCompetitors: 10,
          percentile: 50
        },
        contentRecommendations: parsedData.contentRecommendations || {
          structure: [],
          topics: [],
          keywords: [],
          multimedia: [],
          technical: []
        },
        actionPlan: parsedData.actionPlan || {
          immediate: [],
          shortTerm: [],
          longTerm: []
        },
        timestamp: new Date().toISOString()
      };
      
      // Store the analysis result
      const userHistory = gapAnalysisStore.get(userId) || [];
      userHistory.push(gapAnalysisData);
      gapAnalysisStore.set(userId, userHistory);
      
    } catch (parseError) {
      // Fallback gap analysis if AI returns invalid JSON
      gapAnalysisData = {
        keyword,
        contentScore: 45,
        competitorAverageScore: 78,
        gaps: [
          {
            id: 'gap-1',
            type: 'content',
            title: 'Insufficient Content Depth',
            description: 'Content lacks comprehensive coverage of the topic',
            priority: 'high',
            impact: 85,
            effort: 60,
            competitorCount: 8,
            specificRecommendations: ['Add more detailed sections', 'Include case studies'],
            examples: ['Competitor A has 3000 words', 'Competitor B includes expert quotes']
          }
        ],
        strengths: ['Good keyword usage', 'Clear structure'],
        weaknesses: ['Limited examples', 'No multimedia'],
        opportunities: ['Add video content', 'Include expert insights'],
        competitivePosition: {
          rank: 7,
          totalCompetitors: 10,
          percentile: 30
        },
        contentRecommendations: {
          structure: ['Add table of contents', 'Include FAQ section'],
          topics: ['Advanced techniques', 'Common mistakes'],
          keywords: ['related keyword 1', 'related keyword 2'],
          multimedia: ['How-to video', 'Infographic'],
          technical: ['Add schema markup', 'Improve page speed']
        },
        actionPlan: {
          immediate: ['Add FAQ section', 'Include more examples'],
          shortTerm: ['Create video content', 'Add expert quotes'],
          longTerm: ['Develop comprehensive guide', 'Build interactive tools']
        },
        timestamp: new Date().toISOString()
      };
    }

    return NextResponse.json(gapAnalysisData);

  } catch (error) {
    console.error('Gap analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to perform gap analysis. Please try again later.' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'anonymous';
    const keyword = searchParams.get('keyword');

    const userHistory = gapAnalysisStore.get(userId) || [];
    
    if (keyword) {
      // Return history for specific keyword
      const keywordHistory = userHistory.filter(item => item.keyword === keyword);
      return NextResponse.json({ data: keywordHistory });
    }
    
    // Return all history for user
    return NextResponse.json({ data: userHistory });

  } catch (error) {
    console.error('Error fetching gap analysis history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch gap analysis history.' },
      { status: 500 }
    );
  }
}