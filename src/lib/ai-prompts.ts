/**
 * AI Prompt Optimization Utilities
 * Provides personalized, structured prompts for different SEO analysis scenarios
 */

export interface PromptContext {
  userType: 'free' | 'premium' | 'enterprise'
  contentType: 'blog-post' | 'product-page' | 'landing-page' | 'service-page' | 'category-page'
  targetAudience: string
  businessGoal: 'traffic' | 'conversions' | 'brand-awareness' | 'lead-generation'
  experienceLevel: 'beginner' | 'intermediate' | 'advanced'
}

export interface SEOScoreLevel {
  level: 'excellent' | 'good' | 'fair' | 'poor'
  score: number
  color: string
  description: string
  nextSteps: string[]
}

export const SEOSCORE_LEVELS: SEOScoreLevel[] = [
  {
    level: 'excellent',
    score: 80,
    color: 'green',
    description: 'Your content is highly optimized for search engines',
    nextSteps: [
      'Monitor rankings and traffic',
      'Consider expanding content scope',
      'Build quality backlinks',
      'Update content regularly'
    ]
  },
  {
    level: 'good',
    score: 60,
    color: 'blue',
    description: 'Your content is well-optimized with room for improvement',
    nextSteps: [
      'Optimize meta descriptions',
      'Improve internal linking',
      'Add more multimedia content',
      'Enhance readability'
    ]
  },
  {
    level: 'fair',
    score: 40,
    color: 'yellow',
    description: 'Your content needs significant optimization improvements',
    nextSteps: [
      'Focus on keyword optimization',
      'Improve content structure',
      'Add comprehensive information',
      'Fix technical SEO issues'
    ]
  },
  {
    level: 'poor',
    score: 0,
    color: 'red',
    description: 'Your content requires immediate SEO attention',
    nextSteps: [
      'Rewrite content with SEO best practices',
      'Fix all technical issues',
      'Conduct keyword research',
      'Improve user experience'
    ]
  }
]

export function getSEOScoreLevel(score: number): SEOScoreLevel {
  return SEOSCORE_LEVELS.find(level => score >= level.score) || SEOSCORE_LEVELS[3]
}

export function createPersonalizedPrompt(
  basePrompt: string,
  context: PromptContext,
  analysisType: 'seo-analysis' | 'keyword-research' | 'technical-audit' | 'competitor-analysis'
): string {
  const { userType, contentType, targetAudience, businessGoal, experienceLevel } = context
  
  const userTypeInstructions = {
    free: 'Focus on fundamental SEO improvements that provide the most value. Provide clear, actionable advice that can be implemented without advanced tools.',
    premium: 'Include advanced SEO strategies and detailed recommendations. Provide comprehensive analysis with specific metrics and competitive insights.',
    enterprise: 'Deliver enterprise-level SEO analysis with strategic recommendations, technical depth, and scalability considerations. Include ROI projections and competitive intelligence.'
  }

  const contentTypeInstructions = {
    'blog-post': 'Optimize for informational intent, readability, and engagement. Focus on comprehensive coverage and user value.',
    'product-page': 'Optimize for commercial intent, conversion rate, and product features. Focus on persuasive copy and trust signals.',
    'landing-page': 'Optimize for lead generation and conversion. Focus on clear value proposition, trust elements, and call-to-action optimization.',
    'service-page': 'Optimize for service discovery and credibility. Focus on expertise demonstration, social proof, and local SEO factors.',
    'category-page': 'Optimize for navigation and product/service discovery. Focus on internal linking, user experience, and comprehensive categorization.'
  }

  const businessGoalInstructions = {
    traffic: 'Prioritize strategies that increase organic traffic, visibility, and click-through rates.',
    conversions: 'Focus on conversion optimization, user intent matching, and persuasive content elements.',
    'brand-awareness': 'Emphasize brand messaging, authority building, and topical relevance.',
    'lead-generation': 'Optimize for lead capture, trust building, and clear value communication.'
  }

  const experienceLevelInstructions = {
    beginner: 'Provide clear, step-by-step instructions with explanations of SEO concepts. Avoid jargon or explain technical terms.',
    intermediate: 'Include detailed explanations with some technical depth. Assume basic SEO knowledge.',
    advanced: 'Provide technical insights, advanced strategies, and nuanced recommendations. Assume deep SEO expertise.'
  }

  const analysisTypeInstructions = {
    'seo-analysis': 'Provide structured JSON output with specific metrics, actionable recommendations, and priority-based suggestions.',
    'keyword-research': 'Deliver comprehensive keyword data with search intent, competition analysis, and strategic recommendations.',
    'technical-audit': 'Focus on technical SEO issues with severity levels, implementation guidance, and impact assessments.',
    'competitor-analysis': 'Provide competitive intelligence, gap analysis, and strategic recommendations for market positioning.'
  }

  return `
${basePrompt}

CONTEXTUAL INSTRUCTIONS:
User Type: ${userType}
- ${userTypeInstructions[userType]}

Content Type: ${contentType}
- ${contentTypeInstructions[contentType]}

Target Audience: ${targetAudience}
- Tailor recommendations for this specific audience demographic and needs.

Business Goal: ${businessGoal}
- ${businessGoalInstructions[businessGoal]}

Experience Level: ${experienceLevel}
- ${experienceLevelInstructions[experienceLevel]}

Analysis Type: ${analysisType}
- ${analysisTypeInstructions[analysisType]}

RESPONSE REQUIREMENTS:
1. Structure your response as valid JSON
2. Include clear priority levels (High/Medium/Low) for all recommendations
3. Provide specific, actionable next steps
4. Include "whyThisMatters" explanations for critical recommendations
5. Add estimated implementation time where relevant
6. Consider the user's experience level when explaining concepts
7. Focus on recommendations that align with the specified business goal
8. Optimize for the specific content type and target audience

Remember: Your analysis should be immediately actionable and provide clear value based on the user's specific context and goals.
`.trim()
}

export function createSEOAnalysisPrompt(
  content: string,
  keyword: string,
  context: PromptContext
): string {
  const basePrompt = `You are an advanced SEO expert AI assistant. Analyze the following content for comprehensive SEO optimization.

TARGET KEYWORD: ${keyword || 'Not specified'}
CONTENT: "${content}"

Please provide a detailed SEO analysis including:
1. Overall SEO score (0-100) with justification
2. Readability assessment and score (0-100)
3. Keyword density analysis and optimization
4. Content structure evaluation
5. Meta elements analysis (title, description)
6. Internal and external linking opportunities
7. User experience factors
8. Mobile optimization considerations
9. Content depth and quality assessment
10. Specific actionable recommendations with priorities

Format your response as a JSON object with the following structure:
{
  "seoScore": number,
  "readability": {
    "score": number,
    "issues": ["string"],
    "recommendations": ["string"]
  },
  "keywordAnalysis": {
    "density": number,
    "placement": ["string"],
    "opportunities": ["string"]
  },
  "contentStructure": {
    "headings": {"h1": number, "h2": number, "h3": number},
    "paragraphs": number,
    "assessment": "string"
  },
  "metaElements": {
    "titleLength": number,
    "descriptionLength": number,
    "recommendations": ["string"]
  },
  "linking": {
    "internal": number,
    "external": number,
    "suggestions": ["string"]
  },
  "recommendations": [
    {
      "priority": "high|medium|low",
      "category": "content|technical|user-experience",
      "issue": "string",
      "solution": "string",
      "whyThisMatters": "string",
      "estimatedTime": "string"
    }
  ],
  "nextSteps": ["string"],
  "scoreLevel": "excellent|good|fair|poor",
  "explanation": {
    "overallScore": {
      "rationale": "string",
      "keyFactors": ["string"],
      "improvementPotential": "string"
    },
    "categoryBreakdown": {
      "contentQuality": {
        "score": number,
        "explanation": "string",
        "strengths": ["string"],
        "weaknesses": ["string"]
      },
      "technicalSEO": {
        "score": number,
        "explanation": "string",
        "strengths": ["string"],
        "weaknesses": ["string"]
      },
      "userExperience": {
        "score": number,
        "explanation": "string",
        "strengths": ["string"],
        "weaknesses": ["string"]
      },
      "keywordOptimization": {
        "score": number,
        "explanation": "string",
        "strengths": ["string"],
        "weaknesses": ["string"]
      }
    },
    "scoreJustification": {
      "whyThisScore": "string",
      "whatItMeans": "string",
      "howToImprove": "string",
      "quickWins": ["string"],
      "longTermStrategy": ["string"]
    }
  }
}`

  return createPersonalizedPrompt(basePrompt, context, 'seo-analysis')
}

export function createKeywordResearchPrompt(
  seedKeyword: string,
  context: PromptContext
): string {
  const basePrompt = `You are an expert keyword research analyst. Conduct comprehensive keyword research based on the provided seed keyword.

SEED KEYWORD: ${seedKeyword}

Please provide detailed keyword analysis including:
1. Exact match keyword variations
2. Phrase match opportunities
3. Long-tail keyword suggestions
4. Search intent analysis
5. Competition level assessment
6. Search volume estimates
7. Keyword difficulty scoring
8. Content opportunity identification
9. Seasonal trends (if applicable)
10. Strategic recommendations

Format your response as a JSON object with the following structure:
{
  "seedKeyword": "string",
  "exactMatch": [
    {
      "keyword": "string",
      "volume": "low|medium|high",
      "competition": "low|medium|high",
      "intent": "informational|commercial|navigational|transactional",
      "difficulty": number,
      "opportunity": "string"
    }
  ],
  "phraseMatch": [
    {
      "keyword": "string",
      "volume": "low|medium|high",
      "competition": "low|medium|high",
      "intent": "informational|commercial|navigational|transactional",
      "difficulty": number,
      "opportunity": "string"
    }
  ],
  "longTail": [
    {
      "keyword": "string",
      "volume": "low|medium|high",
      "competition": "low|medium|high",
      "intent": "informational|commercial|navigational|transactional",
      "difficulty": number,
      "opportunity": "string"
    }
  ],
  "searchIntent": {
    "primary": "string",
    "secondary": ["string"],
    "analysis": "string"
  },
  "trends": {
    "seasonal": boolean,
    "growth": "stable|growing|declining",
    "insights": ["string"]
  },
  "recommendations": [
    {
      "priority": "high|medium|low",
      "keyword": "string",
      "strategy": "string",
      "whyThisMatters": "string",
      "estimatedTime": "string"
    }
  ],
  "contentOpportunities": ["string"]
}`

  return createPersonalizedPrompt(basePrompt, context, 'keyword-research')
}

export function createTechnicalAuditPrompt(
  url: string,
  context: PromptContext
): string {
  const basePrompt = `You are a technical SEO expert. Conduct a comprehensive technical SEO audit for the provided URL.

URL: ${url}

Please analyze the following technical SEO aspects:
1. Page performance and loading speed
2. Mobile-friendliness and responsiveness
3. Indexing and crawlability
4. Site architecture and internal linking
5. Security (HTTPS, headers)
6. Structured data implementation
7. Meta tags and technical elements
8. Image optimization
9. Core Web Vitals assessment
10. Technical errors and issues

Format your response as a JSON object with the following structure:
{
  "overallScore": number,
  "categories": {
    "performance": {
      "score": number,
      "issues": [
        {
          "type": "critical|warning|recommendation",
          "message": "string",
          "priority": "high|medium|low",
          "impact": "string"
        }
      ]
    },
    "mobile": {
      "score": number,
      "issues": [
        {
          "type": "critical|warning|recommendation",
          "message": "string",
          "priority": "high|medium|low",
          "impact": "string"
        }
      ]
    },
    "indexing": {
      "score": number,
      "issues": [
        {
          "type": "critical|warning|recommendation",
          "message": "string",
          "priority": "high|medium|low",
          "impact": "string"
        }
      ]
    },
    "architecture": {
      "score": number,
      "issues": [
        {
          "type": "critical|warning|recommendation",
          "message": "string",
          "priority": "high|medium|low",
          "impact": "string"
        }
      ]
    },
    "security": {
      "score": number,
      "issues": [
        {
          "type": "critical|warning|recommendation",
          "message": "string",
          "priority": "high|medium|low",
          "impact": "string"
        }
      ]
    },
    "metadata": {
      "score": number,
      "issues": [
        {
          "type": "critical|warning|recommendation",
          "message": "string",
          "priority": "high|medium|low",
          "impact": "string"
        }
      ]
    }
  },
  "coreWebVitals": {
    "lcp": "string",
    "fid": "string",
    "cls": "string",
    "assessment": "string"
  },
  "recommendations": [
    {
      "priority": "high|medium|low",
      "category": "performance|mobile|indexing|architecture|security|metadata",
      "issue": "string",
      "solution": "string",
      "whyThisMatters": "string",
      "estimatedTime": "string"
    }
  ],
  "criticalIssues": number,
  "warnings": number,
  "recommendationsCount": number,
  "nextSteps": ["string"]
}`

  return createPersonalizedPrompt(basePrompt, context, 'technical-audit')
}

export function createCompetitorAnalysisPrompt(
  yourWebsite: string,
  competitors: string[],
  keyword: string,
  context: PromptContext
): string {
  const basePrompt = `You are a competitive SEO intelligence expert. Conduct a comprehensive competitor analysis.

YOUR WEBSITE: ${yourWebsite}
COMPETITORS: ${competitors.join(', ')}
TARGET KEYWORD: ${keyword || 'Not specified'}

Please provide detailed competitive analysis including:
1. Overall competitive positioning
2. Content quality comparison
3. Technical SEO health comparison
4. Keyword targeting effectiveness
5. Backlink authority analysis
6. User experience comparison
7. Content gap identification
8. Strength and weakness assessment
9. Strategic opportunities
10. Actionable recommendations

Format your response as a JSON object with the following structure:
{
  "overallAnalysis": {
    "yourScore": number,
    "averageCompetitorScore": number,
    "marketPosition": "leader|challenger|follower|newcomer",
    "keyOpportunities": ["string"],
    "mainThreats": ["string"]
  },
  "competitors": [
    {
      "url": "string",
      "score": number,
      "contentQuality": "excellent|good|fair|poor",
      "technicalHealth": "excellent|good|fair|poor",
      "keywordTargeting": "excellent|good|fair|poor",
      "backlinkAuthority": "high|medium|low",
      "topKeywords": ["string"],
      "strengths": ["string"],
      "weaknesses": ["string"],
      "opportunities": ["string"]
    }
  ],
  "contentGaps": {
    "missingTopics": ["string"],
    "underperformingContent": ["string"],
    "opportunityKeywords": ["string"]
  },
  "recommendations": {
    "immediateActions": ["string"],
    "strategicMoves": ["string"],
    "longTermStrategy": ["string"]
  },
  "benchmarking": {
    "contentLength": {
      "yours": number,
      "competitors": number,
      "recommendation": "string"
    },
    "backlinkCount": {
      "yours": number,
      "competitors": number,
      "recommendation": "string"
    },
    "keywordDensity": {
      "yours": number,
      "competitors": number,
      "recommendation": "string"
    }
  }
}`

  return createPersonalizedPrompt(basePrompt, context, 'competitor-analysis')
}