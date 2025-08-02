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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  TrendingUp, 
  TrendingDown, 
  Brain, 
  Target, 
  BarChart3, 
  LineChart,
  AreaChart,
  PieChart,
  Activity,
  Zap,
  Clock,
  Calendar,
  Award,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  Database,
  Cpu,
  Network,
  Globe,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Users,
  DollarSign,
  MousePointer,
  ArrowUpRight,
  ArrowDownRight,
  Minus
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ForecastData {
  period: string;
  actual: number;
  predicted: number;
  confidence: number;
  factors: string[];
}

interface MarketTrend {
  id: string;
  name: string;
  category: string;
  impact: 'high' | 'medium' | 'low';
  timeframe: string;
  description: string;
  recommendations: string[];
  confidence: number;
  sources: string[];
}

interface CompetitorForecast {
  competitor: string;
  currentRank: number;
  predictedRank: number;
  change: number;
  confidence: number;
  keyFactors: string[];
  timeframe: string;
}

interface KeywordPrediction {
  keyword: string;
  currentVolume: number;
  predictedVolume: number;
  trend: 'rising' | 'stable' | 'declining';
  seasonality: number;
  confidence: number;
  relatedTrends: string[];
  opportunityScore: number;
}

interface RiskAssessment {
  type: 'algorithm' | 'competition' | 'market' | 'technical';
  severity: 'high' | 'medium' | 'low';
  description: string;
  probability: number;
  impact: number;
  mitigation: string[];
  timeframe: string;
}

interface Opportunity {
  id: string;
  title: string;
  category: string;
  potential: number;
  difficulty: number;
  timeframe: string;
  description: string;
  requirements: string[];
  estimatedROI: string;
  confidence: number;
}

export default function PredictiveAnalyticsDashboard() {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('traffic');
  const { toast } = useToast();

  // Traffic Forecast State
  const [trafficForecast, setTrafficForecast] = useState<ForecastData[]>([]);
  const [forecastConfig, setForecastConfig] = useState({
    timeframe: '6months',
    model: 'neural',
    includeSeasonal: true,
    includeEvents: true
  });

  // Market Trends State
  const [marketTrends, setMarketTrends] = useState<MarketTrend[]>([]);
  const [trendFilters, setTrendFilters] = useState({
    category: 'all',
    impact: 'all',
    timeframe: 'all'
  });

  // Competitor Forecast State
  const [competitorForecasts, setCompetitorForecasts] = useState<CompetitorForecast[]>([]);
  const [competitorConfig, setCompetitorConfig] = useState({
    keyword: '',
    location: 'us',
    timeframe: '3months'
  });

  // Keyword Predictions State
  const [keywordPredictions, setKeywordPredictions] = useState<KeywordPrediction[]>([]);
  const [keywordInput, setKeywordInput] = useState('');

  // Risk Assessment State
  const [riskAssessments, setRiskAssessments] = useState<RiskAssessment[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);

  // AI Insights State
  const [aiInsights, setAiInsights] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<string[]>([]);

  const generateTrafficForecast = async () => {
    setLoading(true);
    try {
      // Simulate API call - in real implementation, this would call your AI backend
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockForecast: ForecastData[] = [
        {
          period: 'Jan 2024',
          actual: 12500,
          predicted: 12800,
          confidence: 92,
          factors: ['Seasonal growth', 'Content optimization', 'Backlink acquisition']
        },
        {
          period: 'Feb 2024',
          actual: 13200,
          predicted: 13500,
          confidence: 89,
          factors: ['Algorithm update', 'Competitor changes', 'User behavior shifts']
        },
        {
          period: 'Mar 2024',
          actual: null,
          predicted: 14200,
          confidence: 85,
          factors: ['Spring trends', 'New content strategy', 'Technical improvements']
        },
        {
          period: 'Apr 2024',
          actual: null,
          predicted: 15100,
          confidence: 82,
          factors: ['Market expansion', 'Social media campaigns', 'Voice search optimization']
        },
        {
          period: 'May 2024',
          actual: null,
          predicted: 15800,
          confidence: 78,
          factors: ['Industry events', 'Product launches', 'Mobile optimization']
        },
        {
          period: 'Jun 2024',
          actual: null,
          predicted: 16500,
          confidence: 75,
          factors: ['Summer trends', 'International expansion', 'AI content integration']
        }
      ];

      setTrafficForecast(mockForecast);
      toast({
        title: "Forecast Generated",
        description: "Traffic forecast generated successfully using neural network analysis"
      });
    } catch (error) {
      toast({
        title: "Forecast Failed",
        description: "Failed to generate traffic forecast",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const analyzeMarketTrends = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockTrends: MarketTrend[] = [
        {
          id: '1',
          name: 'AI-Powered Content Optimization',
          category: 'Technology',
          impact: 'high',
          timeframe: '3-6 months',
          description: 'Increasing adoption of AI tools for content creation and optimization',
          recommendations: [
            'Implement AI content optimization tools',
            'Focus on quality over quantity',
            'Monitor AI-generated content guidelines'
          ],
          confidence: 88,
          sources: ['Industry reports', 'Search engine announcements', 'Market research']
        },
        {
          id: '2',
          name: 'Voice Search Dominance',
          category: 'User Behavior',
          impact: 'high',
          timeframe: '6-12 months',
          description: 'Rapid growth in voice search queries requiring conversational content',
          recommendations: [
            'Optimize for natural language queries',
            'Create FAQ-style content',
            'Improve local SEO for voice search'
          ],
          confidence: 92,
          sources: ['Search trend data', 'Device usage statistics', 'User behavior studies']
        },
        {
          id: '3',
          name: 'E-A-T Importance Growth',
          category: 'Algorithm',
          impact: 'medium',
          timeframe: 'Ongoing',
          description: 'Increasing emphasis on Expertise, Authoritativeness, and Trustworthiness',
          recommendations: [
            'Build author profiles and credentials',
            'Acquire high-quality backlinks',
            'Showcase expertise and experience'
          ],
          confidence: 95,
          sources: ['Google guidelines', 'Algorithm updates', 'Industry best practices']
        }
      ];

      setMarketTrends(mockTrends);
      toast({
        title: "Trend Analysis Complete",
        description: `Identified ${mockTrends.length} key market trends`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze market trends",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const generateCompetitorForecast = async () => {
    if (!competitorConfig.keyword) {
      toast({
        title: "Validation Error",
        description: "Please enter a keyword for competitor forecasting",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1800));
      
      const mockCompetitorForecasts: CompetitorForecast[] = [
        {
          competitor: 'competitor1.com',
          currentRank: 1,
          predictedRank: 2,
          change: -1,
          confidence: 76,
          keyFactors: ['Content stagnation', 'Technical debt', 'Backlink loss'],
          timeframe: '3 months'
        },
        {
          competitor: 'competitor2.com',
          currentRank: 3,
          predictedRank: 1,
          change: 2,
          confidence: 82,
          keyFactors: ['New content strategy', 'Technical improvements', 'Social media growth'],
          timeframe: '3 months'
        },
        {
          competitor: 'competitor3.com',
          currentRank: 2,
          predictedRank: 3,
          change: -1,
          confidence: 68,
          keyFactors: ['Algorithm penalty risk', 'Content quality issues', 'User experience problems'],
          timeframe: '3 months'
        },
        {
          competitor: 'your-site.com',
          currentRank: 5,
          predictedRank: 4,
          change: 1,
          confidence: 71,
          keyFactors: ['Content optimization', 'Technical SEO improvements', 'Backlink acquisition'],
          timeframe: '3 months'
        }
      ];

      setCompetitorForecasts(mockCompetitorForecasts);
      toast({
        title: "Competitor Forecast Complete",
        description: "Generated competitor ranking predictions"
      });
    } catch (error) {
      toast({
        title: "Forecast Failed",
        description: "Failed to generate competitor forecast",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const predictKeywordPerformance = async () => {
    if (!keywordInput.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter keywords for prediction",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1600));
      
      const keywords = keywordInput.split('\n').filter(k => k.trim());
      const mockPredictions: KeywordPrediction[] = keywords.map((keyword, index) => ({
        keyword: keyword.trim(),
        currentVolume: Math.floor(Math.random() * 10000) + 1000,
        predictedVolume: Math.floor(Math.random() * 12000) + 1200,
        trend: Math.random() > 0.3 ? 'rising' : Math.random() > 0.5 ? 'stable' : 'declining',
        seasonality: Math.floor(Math.random() * 100),
        confidence: Math.floor(Math.random() * 30) + 70,
        relatedTrends: ['AI integration', 'Voice search', 'Mobile optimization'],
        opportunityScore: Math.floor(Math.random() * 100)
      }));

      setKeywordPredictions(mockPredictions);
      toast({
        title: "Keyword Predictions Generated",
        description: `Generated predictions for ${mockPredictions.length} keywords`
      });
    } catch (error) {
      toast({
        title: "Prediction Failed",
        description: "Failed to generate keyword predictions",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const assessRisksAndOpportunities = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockRisks: RiskAssessment[] = [
        {
          type: 'algorithm',
          severity: 'medium',
          description: 'Upcoming algorithm update may impact current rankings',
          probability: 65,
          impact: 75,
          mitigation: [
            'Diversify traffic sources',
            'Improve content quality',
            'Build natural backlink profile'
          ],
          timeframe: '1-2 months'
        },
        {
          type: 'competition',
          severity: 'high',
          description: 'New competitors entering the market with aggressive strategies',
          probability: 80,
          impact: 85,
          mitigation: [
            'Strengthen brand authority',
            'Improve user experience',
            'Accelerate content production'
          ],
          timeframe: '3-6 months'
        },
        {
          type: 'technical',
          severity: 'low',
          description: 'Site speed improvements needed for mobile-first indexing',
          probability: 45,
          impact: 60,
          mitigation: [
            'Optimize images and code',
            'Implement caching strategies',
            'Consider CDN implementation'
          ],
          timeframe: '2-3 months'
        }
      ];

      const mockOpportunities: Opportunity[] = [
        {
          id: '1',
          title: 'Voice Search Optimization',
          category: 'Technical SEO',
          potential: 85,
          difficulty: 60,
          timeframe: '3-6 months',
          description: 'Capitalize on growing voice search trend with conversational content',
          requirements: ['Content restructuring', 'Schema markup', 'Local SEO optimization'],
          estimatedROI: '150-200%',
          confidence: 88
        },
        {
          id: '2',
          title: 'AI Content Integration',
          category: 'Content Strategy',
          potential: 92,
          difficulty: 75,
          timeframe: '6-12 months',
          description: 'Implement AI-powered content creation and optimization tools',
          requirements: ['AI tool selection', 'Team training', 'Process integration'],
          estimatedROI: '200-300%',
          confidence: 82
        },
        {
          id: '3',
          title: 'International Expansion',
          category: 'Market Growth',
          potential: 78,
          difficulty: 85,
          timeframe: '12-18 months',
          description: 'Expand SEO presence to international markets',
          requirements: ['Market research', 'Localization', 'International SEO strategy'],
          estimatedROI: '180-250%',
          confidence: 75
        }
      ];

      setRiskAssessments(mockRisks);
      setOpportunities(mockOpportunities);
      
      // Generate AI insights
      const mockInsights = [
        'Neural network analysis indicates 23% growth potential in Q2 2024',
        'Competitor vulnerability detected in content freshness - opportunity to gain 2-3 positions',
        'Voice search queries projected to increase by 45% in the next 6 months',
        'Mobile-first optimization could improve rankings by 15-20%',
        'AI-powered content strategy shows 3x higher engagement rates'
      ];

      const mockRecommendations = [
        'Prioritize technical SEO improvements for mobile-first indexing',
        'Develop voice search optimized content for high-intent keywords',
        'Implement AI content tools to scale production while maintaining quality',
        'Build authoritative backlinks through strategic partnerships',
        'Monitor algorithm updates and adjust strategy proactively'
      ];

      setAiInsights(mockInsights);
      setRecommendations(mockRecommendations);

      toast({
        title: "Analysis Complete",
        description: "Risk assessment and opportunity analysis completed"
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to assess risks and opportunities",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'rising': return <ArrowUpRight className="w-4 h-4 text-green-500" />;
      case 'declining': return <ArrowDownRight className="w-4 h-4 text-red-500" />;
      default: return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Brain className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Predictive Analytics & Forecasting</h1>
          <p className="text-muted-foreground">
            AI-powered predictions, trend analysis, and strategic forecasting for SEO success
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="traffic" className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4" />
            <span>Traffic Forecast</span>
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center space-x-2">
            <Activity className="h-4 w-4" />
            <span>Market Trends</span>
          </TabsTrigger>
          <TabsTrigger value="competitors" className="flex items-center space-x-2">
            <Target className="h-4 w-4" />
            <span>Competitor Forecast</span>
          </TabsTrigger>
          <TabsTrigger value="keywords" className="flex items-center space-x-2">
            <Search className="h-4 w-4" />
            <span>Keyword Prediction</span>
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex items-center space-x-2">
            <Lightbulb className="h-4 w-4" />
            <span>AI Insights</span>
          </TabsTrigger>
        </TabsList>

        {/* Traffic Forecast Tab */}
        <TabsContent value="traffic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <LineChart className="h-5 w-5" />
                <span>Traffic Forecasting</span>
              </CardTitle>
              <CardDescription>
                Predict future traffic patterns using advanced neural network analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="timeframe">Timeframe</Label>
                  <Select value={forecastConfig.timeframe} onValueChange={(value) => setForecastConfig({...forecastConfig, timeframe: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3months">3 Months</SelectItem>
                      <SelectItem value="6months">6 Months</SelectItem>
                      <SelectItem value="12months">12 Months</SelectItem>
                      <SelectItem value="24months">24 Months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="model">Prediction Model</Label>
                  <Select value={forecastConfig.model} onValueChange={(value) => setForecastConfig({...forecastConfig, model: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="neural">Neural Network</SelectItem>
                      <SelectItem value="arima">ARIMA</SelectItem>
                      <SelectItem value="prophet">Prophet</SelectItem>
                      <SelectItem value="ensemble">Ensemble</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="seasonal"
                    checked={forecastConfig.includeSeasonal}
                    onChange={(e) => setForecastConfig({...forecastConfig, includeSeasonal: e.target.checked})}
                  />
                  <Label htmlFor="seasonal">Include Seasonal</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="events"
                    checked={forecastConfig.includeEvents}
                    onChange={(e) => setForecastConfig({...forecastConfig, includeEvents: e.target.checked})}
                  />
                  <Label htmlFor="events">Include Events</Label>
                </div>
              </div>
              <Button 
                onClick={generateTrafficForecast} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Brain className="w-4 h-4 mr-2" />}
                Generate Traffic Forecast
              </Button>
            </CardContent>
          </Card>

          {trafficForecast.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Forecast Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {trafficForecast.map((data, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium">{data.period}</span>
                          <Badge variant="outline" className={getConfidenceColor(data.confidence)}>
                            {data.confidence}% confidence
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm text-muted-foreground">Actual</div>
                            <div className="text-lg font-semibold">
                              {data.actual ? data.actual.toLocaleString() : 'N/A'}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Predicted</div>
                            <div className="text-lg font-semibold text-primary">
                              {data.predicted.toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Key Factors</div>
                          <div className="flex flex-wrap gap-1">
                            {data.factors.map((factor, factorIndex) => (
                              <Badge key={factorIndex} variant="secondary" className="text-xs">
                                {factor}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Forecast Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">+24%</div>
                      <div className="text-sm text-muted-foreground">Growth Prediction</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">82%</div>
                      <div className="text-sm text-muted-foreground">Avg Confidence</div>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-medium mb-2">Key Insights</h4>
                    <ul className="space-y-1 text-sm">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Steady growth trajectory predicted</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Seasonal patterns well accounted for</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                        <span>Monitor algorithm changes in Q2</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Market Trends Tab */}
        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5" />
                <span>Market Trend Analysis</span>
              </CardTitle>
              <CardDescription>
                Identify emerging trends and their potential impact on your SEO strategy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={trendFilters.category} onValueChange={(value) => setTrendFilters({...trendFilters, category: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="user-behavior">User Behavior</SelectItem>
                      <SelectItem value="algorithm">Algorithm</SelectItem>
                      <SelectItem value="market">Market</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="impact">Impact Level</Label>
                  <Select value={trendFilters.impact} onValueChange={(value) => setTrendFilters({...trendFilters, impact: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="timeframe">Timeframe</Label>
                  <Select value={trendFilters.timeframe} onValueChange={(value) => setTrendFilters({...trendFilters, timeframe: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Timeframes</SelectItem>
                      <SelectItem value="immediate">Immediate (0-3 months)</SelectItem>
                      <SelectItem value="short">Short (3-6 months)</SelectItem>
                      <SelectItem value="medium">Medium (6-12 months)</SelectItem>
                      <SelectItem value="long">Long (12+ months)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button 
                onClick={analyzeMarketTrends} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Activity className="w-4 h-4 mr-2" />}
                Analyze Market Trends
              </Button>
            </CardContent>
          </Card>

          {marketTrends.length > 0 && (
            <div className="space-y-4">
              {marketTrends.map((trend) => (
                <Card key={trend.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{trend.name}</CardTitle>
                        <CardDescription>{trend.description}</CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Badge className={getImpactColor(trend.impact)}>
                          {trend.impact} impact
                        </Badge>
                        <Badge variant="outline">
                          {trend.confidence}% confidence
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Category</div>
                        <div className="font-medium">{trend.category}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Timeframe</div>
                        <div className="font-medium">{trend.timeframe}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Sources</div>
                        <div className="text-sm">{trend.sources.length} sources</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Recommendations</div>
                      <ul className="space-y-1">
                        {trend.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Competitor Forecast Tab */}
        <TabsContent value="competitors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>Competitor Forecasting</span>
              </CardTitle>
              <CardDescription>
                Predict competitor ranking changes and identify strategic opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="keyword">Target Keyword</Label>
                  <Input
                    id="keyword"
                    placeholder="Enter target keyword"
                    value={competitorConfig.keyword}
                    onChange={(e) => setCompetitorConfig({...competitorConfig, keyword: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Select value={competitorConfig.location} onValueChange={(value) => setCompetitorConfig({...competitorConfig, location: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                      <SelectItem value="au">Australia</SelectItem>
                      <SelectItem value="global">Global</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="timeframe">Forecast Period</Label>
                  <Select value={competitorConfig.timeframe} onValueChange={(value) => setCompetitorConfig({...competitorConfig, timeframe: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1month">1 Month</SelectItem>
                      <SelectItem value="3months">3 Months</SelectItem>
                      <SelectItem value="6months">6 Months</SelectItem>
                      <SelectItem value="12months">12 Months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button 
                onClick={generateCompetitorForecast} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Target className="w-4 h-4 mr-2" />}
                Generate Competitor Forecast
              </Button>
            </CardContent>
          </Card>

          {competitorForecasts.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Competitor Ranking Predictions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {competitorForecasts.map((forecast, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="font-medium">{forecast.competitor}</div>
                          <div className="text-sm text-muted-foreground">{forecast.timeframe}</div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground">Rank Change</div>
                            <div className={`flex items-center space-x-1 ${forecast.change > 0 ? 'text-green-600' : forecast.change < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                              {forecast.change > 0 ? <ArrowUpRight className="w-4 h-4" /> : forecast.change < 0 ? <ArrowDownRight className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                              <span className="font-medium">{forecast.change > 0 ? '+' : ''}{forecast.change}</span>
                            </div>
                          </div>
                          <Badge variant="outline" className={getConfidenceColor(forecast.confidence)}>
                            {forecast.confidence}%
                          </Badge>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <div className="text-sm text-muted-foreground">Current Rank</div>
                          <div className="text-lg font-semibold">#{forecast.currentRank}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Predicted Rank</div>
                          <div className="text-lg font-semibold text-primary">#{forecast.predictedRank}</div>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Key Factors</div>
                        <div className="flex flex-wrap gap-1">
                          {forecast.keyFactors.map((factor, factorIndex) => (
                            <Badge key={factorIndex} variant="secondary" className="text-xs">
                              {factor}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Keyword Prediction Tab */}
        <TabsContent value="keywords" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5" />
                <span>Keyword Performance Prediction</span>
              </CardTitle>
              <CardDescription>
                Predict future keyword performance and identify emerging opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="keywords">Keywords (one per line)</Label>
                <Textarea
                  id="keywords"
                  placeholder="Enter keywords to analyze..."
                  value={keywordInput}
                  onChange={(e) => setKeywordInput(e.target.value)}
                  rows={4}
                />
              </div>
              <Button 
                onClick={predictKeywordPerformance} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Search className="w-4 h-4 mr-2" />}
                Predict Keyword Performance
              </Button>
            </CardContent>
          </Card>

          {keywordPredictions.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Keyword Predictions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {keywordPredictions.map((prediction, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium">{prediction.keyword}</span>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(prediction.trend)}
                            <Badge variant="outline" className={getConfidenceColor(prediction.confidence)}>
                              {prediction.confidence}%
                            </Badge>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm text-muted-foreground">Current Volume</div>
                            <div className="font-semibold">{prediction.currentVolume.toLocaleString()}</div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Predicted Volume</div>
                            <div className="font-semibold text-primary">{prediction.predictedVolume.toLocaleString()}</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm text-muted-foreground">Seasonality</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={prediction.seasonality} className="flex-1" />
                              <span className="text-sm">{prediction.seasonality}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Opportunity Score</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={prediction.opportunityScore} className="flex-1" />
                              <span className="text-sm">{prediction.opportunityScore}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Related Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Array.from(new Set(keywordPredictions.flatMap(p => p.relatedTrends))).map((trend, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 border rounded">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{trend}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* AI Insights Tab */}
        <TabsContent value="insights" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5" />
                <span>AI-Powered Insights & Analysis</span>
              </CardTitle>
              <CardDescription>
                Comprehensive risk assessment and opportunity identification using advanced AI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={assessRisksAndOpportunities} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Brain className="w-4 h-4 mr-2" />}
                Generate AI Insights & Analysis
              </Button>
            </CardContent>
          </Card>

          {(aiInsights.length > 0 || riskAssessments.length > 0 || opportunities.length > 0) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* AI Insights */}
              <Card>
                <CardHeader>
                  <CardTitle>AI Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {aiInsights.map((insight, index) => (
                      <div key={index} className="flex items-start space-x-2 p-3 bg-blue-50 rounded-lg">
                        <Brain className="w-4 h-4 text-blue-600 mt-0.5" />
                        <span className="text-sm">{insight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Strategic Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recommendations.map((recommendation, index) => (
                      <div key={index} className="flex items-start space-x-2 p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                        <span className="text-sm">{recommendation}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Risk Assessment */}
              <Card>
                <CardHeader>
                  <CardTitle>Risk Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {riskAssessments.map((risk, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="font-medium">{risk.type.charAt(0).toUpperCase() + risk.type.slice(1)} Risk</div>
                            <div className="text-sm text-muted-foreground">{risk.description}</div>
                          </div>
                          <Badge className={getSeverityColor(risk.severity)}>
                            {risk.severity}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm text-muted-foreground">Probability</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={risk.probability} className="flex-1" />
                              <span className="text-sm">{risk.probability}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Impact</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={risk.impact} className="flex-1" />
                              <span className="text-sm">{risk.impact}%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Mitigation Strategies</div>
                          <ul className="space-y-1">
                            {risk.mitigation.map((strategy, strategyIndex) => (
                              <li key={strategyIndex} className="text-sm flex items-center space-x-1">
                                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                <span>{strategy}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Opportunities */}
              <Card>
                <CardHeader>
                  <CardTitle>Growth Opportunities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {opportunities.map((opportunity) => (
                      <div key={opportunity.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="font-medium">{opportunity.title}</div>
                            <div className="text-sm text-muted-foreground">{opportunity.category}</div>
                          </div>
                          <Badge variant="outline">
                            {opportunity.estimatedROI} ROI
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm text-muted-foreground">Potential</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={opportunity.potential} className="flex-1" />
                              <span className="text-sm">{opportunity.potential}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Difficulty</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={opportunity.difficulty} className="flex-1" />
                              <span className="text-sm">{opportunity.difficulty}%</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground mb-1">{opportunity.description}</div>
                        <div className="text-xs text-muted-foreground">
                          Timeframe: {opportunity.timeframe} • Confidence: {opportunity.confidence}%
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}