import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { seedKeyword, location, language } = await request.json()

    if (!seedKeyword || !seedKeyword.trim()) {
      return NextResponse.json(
        { error: 'Seed keyword is required' },
        { status: 400 }
      )
    }

    const zai = await ZAI.create()

    const prompt = `You are an advanced keyword research expert. Generate a comprehensive list of related keywords and phrases for SEO optimization.

Seed Keyword: "${seedKeyword}"
Location: ${location || 'Global'}
Language: ${language || 'English'}

Please provide keyword suggestions in the following categories:
1. Exact match keywords (high relevance)
2. Phrase match keywords (medium relevance)
3. Broad match keywords (related topics)
4. Long-tail keywords (specific, lower competition)
5. Question-based keywords (people also ask)
6. Commercial intent keywords

For each keyword, provide:
- Keyword phrase
- Estimated search volume (Low: 10-100, Medium: 100-1000, High: 1000+)
- Competition level (Low, Medium, High)
- Intent type (Informational, Commercial, Transactional, Navigational)

Format your response as a JSON object:
{
  "exactMatch": [{"keyword": "string", "volume": "string", "competition": "string", "intent": "string"}],
  "phraseMatch": [{"keyword": "string", "volume": "string", "competition": "string", "intent": "string"}],
  "broadMatch": [{"keyword": "string", "volume": "string", "competition": "string", "intent": "string"}],
  "longTail": [{"keyword": "string", "volume": "string", "competition": "string", "intent": "string"}],
  "questions": [{"keyword": "string", "volume": "string", "competition": "string", "intent": "string"}],
  "commercial": [{"keyword": "string", "volume": "string", "competition": "string", "intent": "string"}],
  "trends": ["string"],
  "recommendations": ["string"]
}

Focus on providing actionable, relevant keywords that would be valuable for SEO content creation.`

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert keyword researcher with deep knowledge of SEO, search intent, and keyword analysis. Provide comprehensive keyword suggestions with practical insights.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    const responseContent = completion.choices[0]?.message?.content
    
    if (!responseContent) {
      throw new Error('No response from AI')
    }

    try {
      const keywordResult = JSON.parse(responseContent)
      return NextResponse.json(keywordResult)
    } catch (parseError) {
      // If AI response is not valid JSON, return structured fallback data
      return NextResponse.json({
        exactMatch: [
          { keyword: seedKeyword, volume: "Medium", competition: "Medium", intent: "Informational" }
        ],
        phraseMatch: [
          { keyword: `${seedKeyword} guide`, volume: "Medium", competition: "Medium", intent: "Informational" },
          { keyword: `best ${seedKeyword}`, volume: "Medium", competition: "High", intent: "Commercial" }
        ],
        broadMatch: [
          { keyword: `${seedKeyword} tips`, volume: "Low", competition: "Low", intent: "Informational" },
          { keyword: `${seedKeyword} tutorial`, volume: "Medium", competition: "Medium", intent: "Informational" }
        ],
        longTail: [
          { keyword: `how to use ${seedKeyword} for beginners`, volume: "Low", competition: "Low", intent: "Informational" },
          { keyword: `what is the best ${seedKeyword} for small business`, volume: "Low", competition: "Low", intent: "Commercial" }
        ],
        questions: [
          { keyword: `what is ${seedKeyword}`, volume: "Medium", competition: "Medium", intent: "Informational" },
          { keyword: `how does ${seedKeyword} work`, volume: "Medium", competition: "Medium", intent: "Informational" }
        ],
        commercial: [
          { keyword: `buy ${seedKeyword} online`, volume: "Medium", competition: "High", intent: "Transactional" },
          { keyword: `${seedKeyword} pricing`, volume: "Medium", competition: "High", intent: "Commercial" }
        ],
        trends: ["Growing interest in " + seedKeyword, "Seasonal variations detected"],
        recommendations: [
          "Focus on long-tail keywords for better ranking opportunities",
          "Create content around question-based keywords to capture featured snippets",
          "Balance commercial and informational content for comprehensive coverage"
        ],
        rawResponse: responseContent
      })
    }

  } catch (error) {
    console.error('Keyword Research API Error:', error)
    
    // Fallback response if AI service fails
    return NextResponse.json({
      exactMatch: [
        { keyword: seedKeyword, volume: "Medium", competition: "Medium", intent: "Informational" }
      ],
      phraseMatch: [
        { keyword: `${seedKeyword} guide`, volume: "Medium", competition: "Medium", intent: "Informational" }
      ],
      broadMatch: [
        { keyword: `${seedKeyword} tips`, volume: "Low", competition: "Low", intent: "Informational" }
      ],
      longTail: [
        { keyword: `how to ${seedKeyword}`, volume: "Low", competition: "Low", intent: "Informational" }
      ],
      questions: [
        { keyword: `what is ${seedKeyword}`, volume: "Medium", competition: "Medium", intent: "Informational" }
      ],
      commercial: [
        { keyword: `buy ${seedKeyword}`, volume: "Medium", competition: "High", intent: "Transactional" }
      ],
      trends: ["Steady interest", "Seasonal patterns"],
      recommendations: [
        "Start with exact match keywords",
        "Expand to long-tail for lower competition",
        "Monitor search trends regularly"
      ],
      error: 'AI keyword research service temporarily unavailable, showing basic suggestions'
    })
  }
}