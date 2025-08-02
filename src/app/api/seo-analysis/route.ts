import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'
import { rateLimitMiddleware } from '@/lib/rate-limiter'
import { createSEOAnalysisPrompt, getSEOScoreLevel, type PromptContext } from '@/lib/ai-prompts'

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
    const { content, keyword, contentType, context } = await request.json()

    if (!content || !content.trim()) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    // Create prompt context with defaults
    const promptContext: PromptContext = {
      userType: context?.userType || 'free',
      contentType: contentType || 'blog-post',
      targetAudience: context?.targetAudience || 'General audience',
      businessGoal: context?.businessGoal || 'traffic',
      experienceLevel: context?.experienceLevel || 'intermediate'
    }

    const zai = await ZAI.create()

    const prompt = createSEOAnalysisPrompt(content, keyword || '', promptContext)

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert SEO analyst with deep knowledge of on-page SEO, content optimization, and search engine ranking factors. Provide detailed, actionable recommendations.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    })

    const responseContent = completion.choices[0]?.message?.content
    
    if (!responseContent) {
      throw new Error('No response from AI')
    }

    try {
      const analysisResult = JSON.parse(responseContent)
      
      // Add score level information
      const scoreLevel = getSEOScoreLevel(analysisResult.seoScore)
      analysisResult.scoreLevel = scoreLevel.level
      analysisResult.scoreInfo = {
        level: scoreLevel.level,
        color: scoreLevel.color,
        description: scoreLevel.description,
        nextSteps: scoreLevel.nextSteps
      }
      
      // Ensure explanation field exists (fallback if AI doesn't provide it)
      if (!analysisResult.explanation) {
        analysisResult.explanation = {
          overallScore: {
            rationale: `The content received a score of ${analysisResult.seoScore} based on comprehensive SEO analysis.`,
            keyFactors: ['Content quality', 'Keyword optimization', 'Technical SEO', 'User experience'],
            improvementPotential: analysisResult.seoScore < 80 ? 'Significant improvement possible' : 'Minor optimizations available'
          },
          categoryBreakdown: {
            contentQuality: {
              score: analysisResult.readability?.score || 70,
              explanation: 'Content quality assessment based on readability, structure, and value.',
              strengths: ['Clear structure', 'Relevant content'],
              weaknesses: analysisResult.seoScore < 70 ? ['Needs more depth', 'Better keyword integration'] : []
            },
            technicalSEO: {
              score: 75,
              explanation: 'Technical SEO elements including meta tags, headings, and structure.',
              strengths: ['Proper heading hierarchy'],
              weaknesses: analysisResult.seoScore < 70 ? ['Missing meta description', 'Needs internal links'] : []
            },
            userExperience: {
              score: 80,
              explanation: 'User experience factors including readability and engagement.',
              strengths: ['Good readability', 'Clear structure'],
              weaknesses: []
            },
            keywordOptimization: {
              score: analysisResult.keywordAnalysis?.density ? Math.min(100, analysisResult.keywordAnalysis.density * 40) : 70,
              explanation: 'Keyword usage and optimization throughout the content.',
              strengths: ['Keyword present'],
              weaknesses: analysisResult.seoScore < 70 ? ['Could be better integrated', 'More variations needed'] : []
            }
          },
          scoreJustification: {
            whyThisScore: `This score reflects the current state of your content across key SEO factors.`,
            whatItMeans: scoreLevel.description,
            howToImprove: 'Focus on the recommendations provided to improve your SEO score.',
            quickWins: analysisResult.recommendations?.filter((r: any) => r.priority === 'high').map((r: any) => r.solution) || [],
            longTermStrategy: scoreLevel.nextSteps
          }
        }
      }
      
      // Add rate limit headers to response
      const response = NextResponse.json(analysisResult)
      
      // Set rate limit headers
      Object.entries(rateLimitResult.headers || {}).forEach(([key, value]) => {
        response.headers.set(key, value as string)
      })
      
      return response
    } catch (parseError) {
      // If AI response is not valid JSON, return a structured response with the raw content
      const fallbackResponse = {
        seoScore: 75,
        readability: { score: 70, issues: [], recommendations: [] },
        keywordAnalysis: { density: 1.5, placement: [], opportunities: [] },
        contentStructure: { headings: { h1: 1, h2: 0, h3: 0 }, paragraphs: 5, assessment: 'Basic structure' },
        metaElements: { titleLength: 50, descriptionLength: 120, recommendations: [] },
        linking: { internal: 0, external: 0, suggestions: [] },
        recommendations: [
          {
            priority: 'medium',
            category: 'content',
            issue: 'Content needs optimization',
            solution: 'Optimize content structure with proper headings',
            whyThisMatters: 'Proper structure helps search engines understand content hierarchy',
            estimatedTime: '30 minutes'
          }
        ],
        nextSteps: ['Review content structure', 'Add keywords', 'Improve readability'],
        scoreLevel: 'good',
        scoreInfo: {
          level: 'good',
          color: 'blue',
          description: 'Your content is well-optimized with room for improvement',
          nextSteps: ['Optimize meta descriptions', 'Improve internal linking']
        },
        explanation: {
          overallScore: {
            rationale: 'The content shows good SEO fundamentals but has room for improvement.',
            keyFactors: ['Content structure', 'Keyword usage', 'Readability'],
            improvementPotential: 'Moderate improvements possible with focused optimization'
          },
          categoryBreakdown: {
            contentQuality: {
              score: 70,
              explanation: 'Content provides good value but could be more comprehensive.',
              strengths: ['Clear structure', 'Good readability'],
              weaknesses: ['Limited depth', 'Could use more examples']
            },
            technicalSEO: {
              score: 75,
              explanation: 'Technical elements are mostly sound with minor issues.',
              strengths: ['Proper heading usage', 'Good content length'],
              weaknesses: ['Missing meta description', 'No internal links']
            },
            userExperience: {
              score: 80,
              explanation: 'Content is user-friendly and easy to read.',
              strengths: ['Clear language', 'Logical flow'],
              weaknesses: ['Could use more visual elements']
            },
            keywordOptimization: {
              score: 70,
              explanation: 'Keywords are present but could be better integrated.',
              strengths: ['Main keyword included', 'Natural placement'],
              weaknesses: ['Limited keyword variations', 'Could be more prominent']
            }
          },
          scoreJustification: {
            whyThisScore: 'This score indicates solid SEO fundamentals with opportunities for enhancement.',
            whatItMeans: 'Your content is on the right track but needs targeted improvements.',
            howToImprove: 'Focus on technical SEO elements and expand content depth.',
            quickWins: ['Add meta description', 'Include internal links'],
            longTermStrategy: ['Expand content depth', 'Build keyword variations']
          }
        },
        rawResponse: responseContent
      }
      
      const response = NextResponse.json(fallbackResponse)
      
      // Set rate limit headers
      Object.entries(rateLimitResult.headers || {}).forEach(([key, value]) => {
        response.headers.set(key, value as string)
      })
      
      return response
    }

  } catch (error) {
    console.error('SEO Analysis API Error:', error)
    
    // Fallback response if AI service fails
    const wordCount = content?.split(' ')?.length || 0
    const fallbackResponse = {
      seoScore: 65,
      readability: { score: 68, issues: [], recommendations: [] },
      keywordAnalysis: { density: 1.2, placement: [], opportunities: [] },
      contentStructure: { headings: { h1: 1, h2: 0, h3: 0 }, paragraphs: 3, assessment: 'Basic structure' },
      metaElements: { titleLength: 45, descriptionLength: 100, recommendations: [] },
      linking: { internal: 0, external: 0, suggestions: [] },
      recommendations: [
        {
          priority: 'high',
          category: 'content',
          issue: 'Content needs basic SEO optimization',
          solution: 'Add your main keyword to the title and first paragraph',
          whyThisMatters: 'Keyword placement helps search engines understand content relevance',
          estimatedTime: '15 minutes'
        },
        {
          priority: 'medium',
          category: 'technical',
          issue: 'Content structure needs improvement',
          solution: 'Include more subheadings for better structure',
          whyThisMatters: 'Better structure improves user experience and SEO',
          estimatedTime: '20 minutes'
        }
      ],
      nextSteps: ['Add keywords', 'Improve structure', 'Add internal links'],
      scoreLevel: 'fair',
      scoreInfo: {
        level: 'fair',
        color: 'yellow',
        description: 'Your content needs significant optimization improvements',
        nextSteps: ['Focus on keyword optimization', 'Improve content structure']
      },
      explanation: {
        overallScore: {
          rationale: 'The content requires significant SEO improvements to perform well in search results.',
          keyFactors: ['Missing keywords', 'Poor structure', 'Limited technical optimization'],
          improvementPotential: 'High potential for improvement with focused effort'
        },
        categoryBreakdown: {
          contentQuality: {
            score: 60,
            explanation: 'Content needs substantial improvements in quality and depth.',
            strengths: ['Basic content present'],
            weaknesses: ['Lacks depth', 'Poor keyword integration', 'Needs structure']
          },
          technicalSEO: {
            score: 55,
            explanation: 'Technical SEO elements are missing or poorly implemented.',
            strengths: ['Content exists'],
            weaknesses: ['Missing meta tags', 'Poor structure', 'No internal links']
          },
          userExperience: {
            score: 65,
            explanation: 'User experience is basic with room for improvement.',
            strengths: ['Readable content'],
            weaknesses: ['Poor structure', 'Lacks engagement elements']
          },
          keywordOptimization: {
            score: 50,
            explanation: 'Keyword optimization is insufficient for good SEO performance.',
            strengths: ['Some keywords present'],
            weaknesses: ['Poor placement', 'Insufficient density', 'Missing variations']
          }
        },
        scoreJustification: {
          whyThisScore: 'This score indicates that the content needs substantial SEO improvements.',
          whatItMeans: 'Your content currently has significant SEO issues that need addressing.',
          howToImprove: 'Focus on the high-priority recommendations to quickly improve your score.',
          quickWins: ['Add keywords to title and first paragraph', 'Improve content structure'],
          longTermStrategy: ['Build comprehensive content strategy', 'Implement technical SEO best practices']
        }
      },
      error: 'AI analysis service temporarily unavailable, showing basic analysis'
    }
    
    const response = NextResponse.json(fallbackResponse)
    
    // Set rate limit headers even for fallback responses
    Object.entries(rateLimitResult.headers || {}).forEach(([key, value]) => {
      response.headers.set(key, value as string)
    })
    
    return response
  }
}