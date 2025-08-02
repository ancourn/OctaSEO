'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { 
  Search, 
  TrendingUp, 
  Users, 
  Target, 
  BarChart3, 
  Brain, 
  Zap,
  Globe,
  Key,
  TriangleAlert,
  Lightbulb,
  Clock,
  Award,
  AlertCircle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CompetitorData {
  url: string;
  title: string;
  description: string;
  position: number;
  domainAuthority: number;
  pageAuthority: number;
  backlinks: number;
  contentLength: number;
  keywordDensity: Record<string, number>;
  semanticScore: number;
  contentScore: number;
  technicalScore: number;
}

interface SERPAnalysisResponse {
  keyword: string;
  searchVolume: number;
  difficulty: number;
  competitors: CompetitorData[];
  topContentFeatures: string[];
  missingContentElements: string[];
  semanticAnalysis: {
    lsiKeywords: string[];
    entities: Array<{
      name: string;
      type: string;
      salience: number;
    }>;
    topics: string[];
  };
  timestamp: string;
  historicalData?: {
    date: string;
    averageScore: number;
    competitorCount: number;
  }[];
}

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

interface ContentGap {
  id: string;
  type: 'structure' | 'content' | 'semantic' | 'technical' | 'multimedia';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  impact: number;
  effort: number;
  competitorCount: number;
  specificRecommendations: string[];
  examples: string[];
}

interface SemanticEnrichmentResponse {
  primaryKeyword: string;
  contentAnalysis: {
    wordCount: number;
    readabilityScore: number;
    keywordDensity: number;
    semanticRichness: number;
    topicalCoverage: number;
  };
  lsiKeywords: Array<{
    keyword: string;
    relevance: number;
    frequency: number;
    competition: number;
    searchVolume: number;
    semanticProximity: number;
  }>;
  entities: Array<{
    name: string;
    type: string;
    salience: number;
    mentions: number;
    sentiment: string;
    importance: number;
  }>;
  topics: Array<{
    topic: string;
    weight: number;
    keywords: string[];
    entities: string[];
    coverage: number;
    recommendation: string;
  }>;
  semanticScore: number;
  recommendations: {
    contentOptimization: string[];
    keywordIntegration: string[];
    entityOptimization: string[];
    topicExpansion: string[];
  };
}

export default function CompetitiveIntelligenceDashboard() {
  const [serpData, setSerpData] = useState<SERPAnalysisResponse | null>(null);
  const [clusters, setClusters] = useState<KeywordCluster[]>([]);
  const [gaps, setGaps] = useState<ContentGap[]>([]);
  const [semanticData, setSemanticData] = useState<SemanticEnrichmentResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('serp');
  const { toast } = useToast();

  // SERP Analysis Form State
  const [serpForm, setSerpForm] = useState({
    url: '',
    keyword: '',
    location: 'us',
    language: 'en'
  });

  // Keyword Clustering Form State
  const [clusteringForm, setClusteringForm] = useState({
    keywords: '',
    content: '',
    algorithm: 'semantic' as const,
    minClusterSize: 2
  });

  // Gap Analysis Form State
  const [gapForm, setGapForm] = useState({
    content: '',
    competitorUrls: '',
    keyword: '',
    analysisDepth: 'comprehensive' as const
  });

  // Semantic Enrichment Form State
  const [semanticForm, setSemanticForm] = useState({
    content: '',
    primaryKeyword: '',
    secondaryKeywords: '',
    enrichmentType: 'comprehensive' as const
  });

  const performSerpAnalysis = async () => {
    if (!serpForm.url || !serpForm.keyword) {
      toast({
        title: "Validation Error",
        description: "Please provide both URL and keyword for SERP analysis.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/serp-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serpForm)
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      setSerpData(data);
      toast({
        title: "SERP Analysis Complete",
        description: `Analyzed ${data.competitors.length} competitors for "${data.keyword}"`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to perform SERP analysis",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const performKeywordClustering = async () => {
    if (!clusteringForm.keywords) {
      toast({
        title: "Validation Error",
        description: "Please provide keywords for clustering.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const keywords = clusteringForm.keywords.split('\n').filter(k => k.trim());
      const response = await fetch('/api/keyword-clustering', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...clusteringForm,
          keywords
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      setClusters(data.clusters);
      toast({
        title: "Clustering Complete",
        description: `Created ${data.clusters.length} keyword clusters`
      });
    } catch (error) {
      toast({
        title: "Clustering Failed",
        description: error instanceof Error ? error.message : "Failed to perform keyword clustering",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const performGapAnalysis = async () => {
    if (!gapForm.content || !gapForm.competitorUrls || !gapForm.keyword) {
      toast({
        title: "Validation Error",
        description: "Please provide content, competitor URLs, and keyword for gap analysis.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const competitorUrls = gapForm.competitorUrls.split('\n').filter(url => url.trim());
      const response = await fetch('/api/gap-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...gapForm,
          competitorUrls
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      setGaps(data.gaps);
      toast({
        title: "Gap Analysis Complete",
        description: `Found ${data.gaps.length} content gaps`
      });
    } catch (error) {
      toast({
        title: "Gap Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to perform gap analysis",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const performSemanticEnrichment = async () => {
    if (!semanticForm.content || !semanticForm.primaryKeyword) {
      toast({
        title: "Validation Error",
        description: "Please provide content and primary keyword for semantic enrichment.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const secondaryKeywords = semanticForm.secondaryKeywords 
        ? semanticForm.secondaryKeywords.split(',').map(k => k.trim())
        : [];
      
      const response = await fetch('/api/semantic-enrichment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...semanticForm,
          secondaryKeywords
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      setSemanticData(data);
      toast({
        title: "Semantic Enrichment Complete",
        description: `Analyzed content with semantic score: ${data.semanticScore}`
      });
    } catch (error) {
      toast({
        title: "Semantic Enrichment Failed",
        description: error instanceof Error ? error.message : "Failed to perform semantic enrichment",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getIntentColor = (intent: string) => {
    switch (intent) {
      case 'informational': return 'bg-blue-100 text-blue-800';
      case 'commercial': return 'bg-green-100 text-green-800';
      case 'navigational': return 'bg-purple-100 text-purple-800';
      case 'transactional': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <BarChart3 className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Competitive Intelligence Dashboard</h1>
          <p className="text-muted-foreground">
            Advanced SEO analysis with SERP competitor insights, keyword clustering, gap analysis, and semantic enrichment
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="serp" className="flex items-center space-x-2">
            <Search className="h-4 w-4" />
            <span>SERP Analysis</span>
          </TabsTrigger>
          <TabsTrigger value="clustering" className="flex items-center space-x-2">
            <Key className="h-4 w-4" />
            <span>Keyword Clustering</span>
          </TabsTrigger>
          <TabsTrigger value="gaps" className="flex items-center space-x-2">
            <TriangleAlert className="h-4 w-4" />
            <span>Gap Analysis</span>
          </TabsTrigger>
          <TabsTrigger value="semantic" className="flex items-center space-x-2">
            <Brain className="h-4 w-4" />
            <span>Semantic Enrichment</span>
          </TabsTrigger>
        </TabsList>

        {/* SERP Analysis Tab */}
        <TabsContent value="serp" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5" />
                <span>SERP Competitor Analysis</span>
              </CardTitle>
              <CardDescription>
                Analyze top-ranking competitors and identify opportunities to outrank them
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="url">Your URL</Label>
                  <Input
                    id="url"
                    placeholder="https://yoursite.com/page"
                    value={serpForm.url}
                    onChange={(e) => setSerpForm({...serpForm, url: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="keyword">Target Keyword</Label>
                  <Input
                    id="keyword"
                    placeholder="your target keyword"
                    value={serpForm.keyword}
                    onChange={(e) => setSerpForm({...serpForm, keyword: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="us"
                    value={serpForm.location}
                    onChange={(e) => setSerpForm({...serpForm, location: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="language">Language</Label>
                  <Input
                    id="language"
                    placeholder="en"
                    value={serpForm.language}
                    onChange={(e) => setSerpForm({...serpForm, language: e.target.value})}
                  />
                </div>
              </div>
              <Button 
                onClick={performSerpAnalysis} 
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Analyzing...' : 'Analyze SERP Competitors'}
              </Button>
            </CardContent>
          </Card>

          {serpData && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Keyword Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>Keyword Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{serpData.keyword}</span>
                    <Badge variant="outline">{serpData.difficulty}/100 Difficulty</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{serpData.searchVolume.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Monthly Searches</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{serpData.competitors.length}</div>
                      <div className="text-sm text-muted-foreground">Competitors</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Content Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Content Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {serpData.topContentFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Award className="h-4 w-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Competitors Table */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Top Competitors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {serpData.competitors.map((competitor, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <Badge variant="outline">#{competitor.position}</Badge>
                              <h4 className="font-medium">{competitor.title}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{competitor.description}</p>
                            <div className="text-xs text-blue-600 truncate">{competitor.url}</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <div className="font-medium">Domain Auth</div>
                            <div>{competitor.domainAuthority}/100</div>
                          </div>
                          <div>
                            <div className="font-medium">Content Score</div>
                            <div>{competitor.contentScore}/100</div>
                          </div>
                          <div>
                            <div className="font-medium">Backlinks</div>
                            <div>{competitor.backlinks.toLocaleString()}</div>
                          </div>
                          <div>
                            <div className="font-medium">Content Length</div>
                            <div>{competitor.contentLength} words</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Keyword Clustering Tab */}
        <TabsContent value="clustering" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Key className="h-5 w-5" />
                <span>Automated Keyword Clustering</span>
              </CardTitle>
              <CardDescription>
                Group keywords by semantic similarity and search intent
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="keywords">Keywords (one per line)</Label>
                <Textarea
                  id="keywords"
                  placeholder="keyword 1&#10;keyword 2&#10;keyword 3"
                  value={clusteringForm.keywords}
                  onChange={(e) => setClusteringForm({...clusteringForm, keywords: e.target.value})}
                  rows={6}
                />
              </div>
              <div>
                <Label htmlFor="content">Context Content (Optional)</Label>
                <Textarea
                  id="content"
                  placeholder="Optional context content for better clustering..."
                  value={clusteringForm.content}
                  onChange={(e) => setClusteringForm({...clusteringForm, content: e.target.value})}
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="algorithm">Clustering Algorithm</Label>
                  <select
                    id="algorithm"
                    className="w-full p-2 border rounded-md"
                    value={clusteringForm.algorithm}
                    onChange={(e) => setClusteringForm({...clusteringForm, algorithm: e.target.value as any})}
                  >
                    <option value="semantic">Semantic Similarity</option>
                    <option value="intent">Search Intent</option>
                    <option value="topic">Topic-based</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="minClusterSize">Minimum Cluster Size</Label>
                  <Input
                    id="minClusterSize"
                    type="number"
                    min="2"
                    value={clusteringForm.minClusterSize}
                    onChange={(e) => setClusteringForm({...clusteringForm, minClusterSize: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              <Button 
                onClick={performKeywordClustering} 
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Clustering...' : 'Cluster Keywords'}
              </Button>
            </CardContent>
          </Card>

          {clusters.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {clusters.map((cluster) => (
                <Card key={cluster.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{cluster.name}</CardTitle>
                      <Badge className={getIntentColor(cluster.intent)}>
                        {cluster.intent}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Keywords in Cluster:</Label>
                      <div className="flex flex-wrap gap-1">
                        {cluster.keywords.map((keyword, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-medium">Search Volume</div>
                        <div>{cluster.searchVolume.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="font-medium">Difficulty</div>
                        <div>{cluster.difficulty}/100</div>
                      </div>
                      <div>
                        <div className="font-medium">Relevance</div>
                        <div>{cluster.relevance}%</div>
                      </div>
                      <div>
                        <div className="font-medium">Keywords</div>
                        <div>{cluster.keywords.length}</div>
                      </div>
                    </div>

                    {cluster.suggestions.length > 0 && (
                      <div>
                        <Label className="text-sm font-medium">Suggestions:</Label>
                        <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                          {cluster.suggestions.map((suggestion, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <Lightbulb className="h-3 w-3 mt-0.5 text-yellow-500" />
                              <span>{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Gap Analysis Tab */}
        <TabsContent value="gaps" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TriangleAlert className="h-5 w-5" />
                <span>Content Gap Analysis</span>
              </CardTitle>
              <CardDescription>
                Identify what your content misses compared to top-ranking pages
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="gapContent">Your Content</Label>
                <Textarea
                  id="gapContent"
                  placeholder="Paste your content here for analysis..."
                  value={gapForm.content}
                  onChange={(e) => setGapForm({...gapForm, content: e.target.value})}
                  rows={8}
                />
              </div>
              <div>
                <Label htmlFor="competitorUrls">Competitor URLs (one per line)</Label>
                <Textarea
                  id="competitorUrls"
                  placeholder="https://competitor1.com/page&#10;https://competitor2.com/page"
                  value={gapForm.competitorUrls}
                  onChange={(e) => setGapForm({...gapForm, competitorUrls: e.target.value})}
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gapKeyword">Target Keyword</Label>
                  <Input
                    id="gapKeyword"
                    placeholder="target keyword"
                    value={gapForm.keyword}
                    onChange={(e) => setGapForm({...gapForm, keyword: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="analysisDepth">Analysis Depth</Label>
                  <select
                    id="analysisDepth"
                    className="w-full p-2 border rounded-md"
                    value={gapForm.analysisDepth}
                    onChange={(e) => setGapForm({...gapForm, analysisDepth: e.target.value as any})}
                  >
                    <option value="basic">Basic</option>
                    <option value="comprehensive">Comprehensive</option>
                    <option value="deep">Deep Analysis</option>
                  </select>
                </div>
              </div>
              <Button 
                onClick={performGapAnalysis} 
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Analyzing Gaps...' : 'Analyze Content Gaps'}
              </Button>
            </CardContent>
          </Card>

          {gaps.length > 0 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">High Priority</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">
                      {gaps.filter(g => g.priority === 'high').length}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Medium Priority</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-600">
                      {gaps.filter(g => g.priority === 'medium').length}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Low Priority</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {gaps.filter(g => g.priority === 'low').length}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {gaps.map((gap) => (
                  <Card key={gap.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{gap.title}</CardTitle>
                        <div className="flex items-center space-x-2">
                          <Badge className={getPriorityColor(gap.priority)}>
                            {gap.priority}
                          </Badge>
                          <Badge variant="outline">{gap.type}</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{gap.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="font-medium">Impact</div>
                          <div className="flex items-center space-x-2">
                            <Progress value={gap.impact} className="flex-1" />
                            <span>{gap.impact}%</span>
                          </div>
                        </div>
                        <div>
                          <div className="font-medium">Effort</div>
                          <div className="flex items-center space-x-2">
                            <Progress value={gap.effort} className="flex-1" />
                            <span>{gap.effort}%</span>
                          </div>
                        </div>
                        <div>
                          <div className="font-medium">Competitors</div>
                          <div>{gap.competitorCount}</div>
                        </div>
                        <div>
                          <div className="font-medium">ROI Score</div>
                          <div>{Math.round((gap.impact / gap.effort) * 100)}%</div>
                        </div>
                      </div>

                      {gap.specificRecommendations.length > 0 && (
                        <div>
                          <Label className="text-sm font-medium">Recommendations:</Label>
                          <ul className="text-sm mt-1 space-y-1">
                            {gap.specificRecommendations.map((rec, index) => (
                              <li key={index} className="flex items-start space-x-2">
                                <Zap className="h-3 w-3 mt-0.5 text-blue-500" />
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        {/* Semantic Enrichment Tab */}
        <TabsContent value="semantic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5" />
                <span>Semantic Enrichment</span>
              </CardTitle>
              <CardDescription>
                Enhance content with LSI keywords, NLP entities, and topic modeling
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="semanticContent">Your Content</Label>
                <Textarea
                  id="semanticContent"
                  placeholder="Paste your content here for semantic analysis..."
                  value={semanticForm.content}
                  onChange={(e) => setSemanticForm({...semanticForm, content: e.target.value})}
                  rows={8}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="primaryKeyword">Primary Keyword</Label>
                  <Input
                    id="primaryKeyword"
                    placeholder="primary keyword"
                    value={semanticForm.primaryKeyword}
                    onChange={(e) => setSemanticForm({...semanticForm, primaryKeyword: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="secondaryKeywords">Secondary Keywords (comma-separated)</Label>
                  <Input
                    id="secondaryKeywords"
                    placeholder="keyword1, keyword2, keyword3"
                    value={semanticForm.secondaryKeywords}
                    onChange={(e) => setSemanticForm({...semanticForm, secondaryKeywords: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="enrichmentType">Enrichment Type</Label>
                <select
                  id="enrichmentType"
                  className="w-full p-2 border rounded-md"
                  value={semanticForm.enrichmentType}
                  onChange={(e) => setSemanticForm({...semanticForm, enrichmentType: e.target.value as any})}
                >
                  <option value="lsi">LSI Keywords Only</option>
                  <option value="entities">Entities Only</option>
                  <option value="topics">Topics Only</option>
                  <option value="comprehensive">Comprehensive Analysis</option>
                </select>
              </div>
              <Button 
                onClick={performSemanticEnrichment} 
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Enriching...' : 'Enrich Content Semantically'}
              </Button>
            </CardContent>
          </Card>

          {semanticData && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Content Analysis Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>Content Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{semanticData.semanticScore}</div>
                      <div className="text-sm text-muted-foreground">Semantic Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{semanticData.contentAnalysis.wordCount}</div>
                      <div className="text-sm text-muted-foreground">Word Count</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Readability</span>
                        <span>{semanticData.contentAnalysis.readabilityScore}%</span>
                      </div>
                      <Progress value={semanticData.contentAnalysis.readabilityScore} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Semantic Richness</span>
                        <span>{semanticData.contentAnalysis.semanticRichness}%</span>
                      </div>
                      <Progress value={semanticData.contentAnalysis.semanticRichness} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Topical Coverage</span>
                        <span>{semanticData.contentAnalysis.topicalCoverage}%</span>
                      </div>
                      <Progress value={semanticData.contentAnalysis.topicalCoverage} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* LSI Keywords */}
              <Card>
                <CardHeader>
                  <CardTitle>Top LSI Keywords</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {semanticData.lsiKeywords.slice(0, 10).map((lsi, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <span className="font-medium">{lsi.keyword}</span>
                        <div className="flex items-center space-x-2 text-sm">
                          <Badge variant="outline">{lsi.relevance}%</Badge>
                          <span className="text-muted-foreground">{lsi.searchVolume.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Entities */}
              <Card>
                <CardHeader>
                  <CardTitle>Key Entities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {semanticData.entities.slice(0, 8).map((entity, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <span className="font-medium">{entity.name}</span>
                          <Badge variant="outline" className="ml-2 text-xs">{entity.type}</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {Math.round(entity.salience * 100)}% salience
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Optimization Recommendations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {semanticData.recommendations.contentOptimization.length > 0 && (
                    <div>
                      <Label className="text-sm font-medium">Content Optimization:</Label>
                      <ul className="text-sm mt-1 space-y-1">
                        {semanticData.recommendations.contentOptimization.slice(0, 3).map((rec, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <Lightbulb className="h-3 w-3 mt-0.5 text-yellow-500" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {semanticData.recommendations.keywordIntegration.length > 0 && (
                    <div>
                      <Label className="text-sm font-medium">Keyword Integration:</Label>
                      <ul className="text-sm mt-1 space-y-1">
                        {semanticData.recommendations.keywordIntegration.slice(0, 3).map((rec, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <Lightbulb className="h-3 w-3 mt-0.5 text-blue-500" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}