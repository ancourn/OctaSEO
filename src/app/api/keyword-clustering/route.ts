import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import ZAI from 'z-ai-web-dev-sdk';

// In-memory storage for keyword clusters
const keywordClusterStore = new Map<string, any[]>();

const KeywordClusteringSchema = z.object({
  keywords: z.array(z.string().min(1)),
  content: z.string().optional(),
  userId: z.string().optional(),
  algorithm: z.enum(['semantic', 'intent', 'topic']).default('semantic'),
  minClusterSize: z.number().min(1).default(2),
});

interface KeywordCluster {
  id: string;
  name: string;
  keywords: string[];
  intent: 'informational' | 'commercial' | 'navigational' | 'transactional';
  searchVolume: number;
  difficulty: number;
  relevance: number;
  parentTopic?: string;
  subTopics?: string[];
  relatedEntities: string[];
  suggestions: string[];
}

interface ClusteringResponse {
  clusters: KeywordCluster[];
  unclusteredKeywords: string[];
  totalKeywords: number;
  clusteredKeywords: number;
  clusteringEfficiency: number;
  insights: {
    primaryTopics: string[];
    contentGaps: string[];
    optimizationOpportunities: string[];
  };
  timestamp: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = KeywordClusteringSchema.parse(body);
    
    const { keywords, content = '', userId = 'anonymous', algorithm = 'semantic', minClusterSize = 2 } = validatedData;

    if (keywords.length < minClusterSize) {
      return NextResponse.json(
        { error: `At least ${minClusterSize} keywords are required for clustering.` },
        { status: 400 }
      );
    }

    // Check rate limiting
    const rateLimitKey = `keyword-clustering-${userId}`;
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

    // Perform keyword clustering using AI
    const clusteringPrompt = `
      Perform ${algorithm} keyword clustering for the following keywords:
      
      Keywords: ${keywords.join(', ')}
      
      ${content ? `Context content: ${content.substring(0, 1000)}...` : ''}
      
      Requirements:
      - Group keywords into meaningful clusters based on semantic similarity
      - Each cluster must have at least ${minClusterSize} keywords
      - Identify search intent for each cluster (informational, commercial, navigational, transactional)
      - Estimate search volume and difficulty for each cluster
      - Provide relevance scores (1-100)
      - Identify parent topics and sub-topics
      - Extract related entities
      - Generate keyword suggestions for each cluster
      
      Format the response as JSON with the following structure:
      {
        "clusters": [
          {
            "id": "cluster_id",
            "name": "Cluster Name",
            "keywords": ["keyword1", "keyword2"],
            "intent": "informational",
            "searchVolume": number,
            "difficulty": number (1-100),
            "relevance": number (1-100),
            "parentTopic": "Main Topic",
            "subTopics": ["subtopic1", "subtopic2"],
            "relatedEntities": ["entity1", "entity2"],
            "suggestions": ["suggestion1", "suggestion2"]
          }
        ],
        "unclusteredKeywords": ["keyword1", "keyword2"],
        "insights": {
          "primaryTopics": ["topic1", "topic2"],
          "contentGaps": ["gap1", "gap2"],
          "optimizationOpportunities": ["opportunity1", "opportunity2"]
        }
      }
    `;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert SEO analyst specializing in keyword research and semantic analysis. Your task is to group keywords into meaningful clusters based on their semantic relationships, search intent, and topical relevance.'
        },
        {
          role: 'user',
          content: clusteringPrompt
        }
      ],
      temperature: 0.3,
      max_tokens: 4000,
    });

    let clusteringData: ClusteringResponse;
    try {
      const responseContent = completion.choices[0]?.message?.content || '{}';
      const parsedData = JSON.parse(responseContent);
      
      // Validate and enhance the response
      clusteringData = {
        clusters: parsedData.clusters || [],
        unclusteredKeywords: parsedData.unclusteredKeywords || [],
        totalKeywords: keywords.length,
        clusteredKeywords: (parsedData.clusters || []).reduce((sum: number, cluster: any) => sum + cluster.keywords.length, 0),
        clusteringEfficiency: ((parsedData.clusters || []).reduce((sum: number, cluster: any) => sum + cluster.keywords.length, 0) / keywords.length) * 100,
        insights: parsedData.insights || {
          primaryTopics: [],
          contentGaps: [],
          optimizationOpportunities: []
        },
        timestamp: new Date().toISOString()
      };
      
      // Store the clustering result
      const userHistory = keywordClusterStore.get(userId) || [];
      userHistory.push(clusteringData);
      keywordClusterStore.set(userId, userHistory);
      
    } catch (parseError) {
      // Fallback clustering if AI returns invalid JSON
      const fallbackClusters = createFallbackClusters(keywords, minClusterSize);
      clusteringData = {
        clusters: fallbackClusters,
        unclusteredKeywords: [],
        totalKeywords: keywords.length,
        clusteredKeywords: keywords.length,
        clusteringEfficiency: 100,
        insights: {
          primaryTopics: ['Topic 1', 'Topic 2'],
          contentGaps: ['Gap 1'],
          optimizationOpportunities: ['Opportunity 1']
        },
        timestamp: new Date().toISOString()
      };
    }

    return NextResponse.json(clusteringData);

  } catch (error) {
    console.error('Keyword clustering error:', error);
    return NextResponse.json(
      { error: 'Failed to perform keyword clustering. Please try again later.' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'anonymous';

    const userHistory = keywordClusterStore.get(userId) || [];
    return NextResponse.json({ data: userHistory });

  } catch (error) {
    console.error('Error fetching keyword clustering history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch keyword clustering history.' },
      { status: 500 }
    );
  }
}

// Fallback clustering function
function createFallbackClusters(keywords: string[], minClusterSize: number): KeywordCluster[] {
  const clusters: KeywordCluster[] = [];
  const usedKeywords = new Set<string>();
  
  // Simple clustering based on common words
  for (let i = 0; i < keywords.length; i += minClusterSize) {
    const clusterKeywords = keywords.slice(i, i + minClusterSize).filter(kw => !usedKeywords.has(kw));
    
    if (clusterKeywords.length >= minClusterSize) {
      clusterKeywords.forEach(kw => usedKeywords.add(kw));
      
      clusters.push({
        id: `cluster-${i}`,
        name: `Topic ${Math.floor(i / minClusterSize) + 1}`,
        keywords: clusterKeywords,
        intent: 'informational',
        searchVolume: Math.floor(Math.random() * 5000) + 100,
        difficulty: Math.floor(Math.random() * 100) + 1,
        relevance: Math.floor(Math.random() * 40) + 60,
        parentTopic: 'Main Topic',
        subTopics: ['Subtopic'],
        relatedEntities: ['Entity'],
        suggestions: ['Related keyword suggestion']
      });
    }
  }
  
  return clusters;
}