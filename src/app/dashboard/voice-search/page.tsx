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
  Mic, 
  MessageSquare, 
  Search, 
  Brain, 
  Target, 
  BarChart3, 
  Zap, 
  CheckCircle, 
  AlertTriangle,
  Lightbulb,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Edit,
  Copy,
  Save,
  Share,
  Settings,
  TrendingUp,
  TrendingDown,
  Minus,
  Award,
  Star,
  BookOpen,
  Users,
  Clock,
  Calendar,
  MapPin,
  Phone,
  Navigation,
  Volume2,
  VolumeX,
  Headphones,
  Smartphone,
  Home,
  Car,
  ShoppingBag,
  Restaurant,
  Coffee,
  Film,
  Music,
  Gamepad2,
  Dumbbell,
  Heart,
  Briefcase,
  GraduationCap,
  Plane,
  Camera,
  Wifi,
  Battery,
  Bluetooth,
  Globe,
  Languages,
  Accessibility,
  Fingerprint,
  Shield,
  Lock,
  Unlock,
  Key,
  CreditCard,
  DollarSign,
  Euro,
  PoundSterling,
  Yen,
  Bitcoin,
  TrendingUp as TrendingIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  Activity as ActivityIcon,
  Database as DatabaseIcon,
  Cpu as CpuIcon,
  Network as NetworkIcon,
  Sparkles as SparklesIcon,
  PenTool as PenToolIcon,
  FileSearch as FileSearchIcon,
  Target as TargetIcon,
  Users as UsersIcon,
  Clock as ClockIcon,
  Calendar as CalendarIcon
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface VoiceQuery {
  query: string;
  intent: 'informational' | 'navigational' | 'transactional' | 'local';
  category: string;
  volume: number;
  difficulty: number;
  opportunity: number;
  suggestions: string[];
  relatedQueries: string[];
  featuredSnippet: boolean;
  localIntent: boolean;
}

interface VoiceSearchTrend {
  keyword: string;
  voiceShare: number;
  trend: 'rising' | 'stable' | 'declining';
  category: string;
  devices: string[];
  demographics: {
    age: string;
    gender: string;
    location: string;
  };
  seasonality: number;
  opportunityScore: number;
}

interface ContentOptimization {
  currentContent: string;
  optimizedContent: string;
  improvements: string[];
  score: {
    overall: number;
    readability: number;
    conversational: number;
    naturalLanguage: number;
    localSeo: number;
    technical: number;
  };
  recommendations: string[];
}

interface VoiceSearchDevice {
  device: string;
  marketShare: number;
  growth: number;
  keyFeatures: string[];
  optimizationTips: string[];
  popularQueries: string[];
}

interface LocalVoiceSearch {
  query: string;
  location: string;
  intent: string;
  volume: number;
  competition: number;
  opportunity: number;
  businessTypes: string[];
  optimizationTips: string[];
  featuredSnippet: boolean;
}

interface VoiceSearchStrategy {
  focusArea: string;
  priority: 'high' | 'medium' | 'low';
  impact: number;
  effort: number;
  timeline: string;
  actions: string[];
  kpis: string[];
  tools: string[];
}

export default function VoiceSearchOptimizationDashboard() {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('analyzer');
  const { toast } = useToast();

  // Voice Query Analyzer State
  const [queryInput, setQueryInput] = useState('');
  const [voiceQueries, setVoiceQueries] = useState<VoiceQuery[]>([]);
  const [queryAnalysis, setQueryAnalysis] = useState<any>(null);

  // Voice Search Trends State
  const [trends, setTrends] = useState<VoiceSearchTrend[]>([]);
  const [trendFilters, setTrendFilters] = useState({
    category: 'all',
    trend: 'all',
    opportunity: 'all'
  });

  // Content Optimization State
  const [contentInput, setContentInput] = useState('');
  const [optimizationResult, setOptimizationResult] = useState<ContentOptimization | null>(null);

  // Device Analysis State
  const [deviceAnalysis, setDeviceAnalysis] = useState<VoiceSearchDevice[]>([]);

  // Local Voice Search State
  const [localSearches, setLocalSearches] = useState<LocalVoiceSearch[]>([]);
  const [locationInput, setLocationInput] = useState('');

  // Strategy Generator State
  const [strategyData, setStrategyData] = useState({
    businessType: '',
    targetAudience: '',
    goals: '',
    budget: ''
  });
  const [generatedStrategy, setGeneratedStrategy] = useState<VoiceSearchStrategy[]>([]);

  const analyzeVoiceQueries = async () => {
    if (!queryInput.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter voice queries to analyze",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const queries = queryInput.split('\n').filter(q => q.trim());
      const mockVoiceQueries: VoiceQuery[] = queries.map((query, index) => ({
        query: query.trim(),
        intent: index % 4 === 0 ? 'informational' : index % 4 === 1 ? 'navigational' : index % 4 === 2 ? 'transactional' : 'local',
        category: index % 3 === 0 ? 'how-to' : index % 3 === 1 ? 'what-is' : 'where-to',
        volume: Math.floor(Math.random() * 50000) + 1000,
        difficulty: Math.floor(Math.random() * 40) + 30,
        opportunity: Math.floor(Math.random() * 50) + 50,
        suggestions: [
          'Use natural language',
          'Include question words',
          'Add conversational phrases',
          'Optimize for featured snippets'
        ],
        relatedQueries: [
          'Related query 1',
          'Related query 2',
          'Related query 3'
        ],
        featuredSnippet: Math.random() > 0.5,
        localIntent: index % 4 === 3
      }));

      setVoiceQueries(mockVoiceQueries);
      
      const mockAnalysis = {
        totalQueries: queries.length,
        averageVolume: Math.floor(Math.random() * 30000) + 5000,
        topCategory: 'how-to',
        intentDistribution: {
          informational: 40,
          navigational: 25,
          transactional: 20,
          local: 15
        },
        topOpportunities: mockVoiceQueries
          .sort((a, b) => b.opportunity - a.opportunity)
          .slice(0, 3)
          .map(q => q.query)
      };

      setQueryAnalysis(mockAnalysis);
      toast({
        title: "Voice Query Analysis Complete",
        description: `Analyzed ${queries.length} voice queries`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze voice queries",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const analyzeVoiceSearchTrends = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1800));
      
      const mockTrends: VoiceSearchTrend[] = [
        {
          keyword: 'near me restaurants',
          voiceShare: 78,
          trend: 'rising',
          category: 'local',
          devices: ['smartphone', 'smart speaker'],
          demographics: {
            age: '25-44',
            gender: 'all',
            location: 'urban'
          },
          seasonality: 85,
          opportunityScore: 92
        },
        {
          keyword: 'how to fix',
          voiceShare: 65,
          trend: 'rising',
          category: 'informational',
          devices: ['smartphone', 'tablet'],
          demographics: {
            age: '18-35',
            gender: 'all',
            location: 'all'
          },
          seasonality: 70,
          opportunityScore: 88
        },
        {
          keyword: 'best price for',
          voiceShare: 58,
          trend: 'stable',
          category: 'transactional',
          devices: ['smartphone', 'smart speaker'],
          demographics: {
            age: '25-54',
            gender: 'all',
            location: 'all'
          },
          seasonality: 75,
          opportunityScore: 85
        },
        {
          keyword: 'what is the weather',
          voiceShare: 82,
          trend: 'stable',
          category: 'informational',
          devices: ['smart speaker', 'smartphone'],
          demographics: {
            age: 'all',
            gender: 'all',
            location: 'all'
          },
          seasonality: 90,
          opportunityScore: 75
        },
        {
          keyword: 'call mom',
          voiceShare: 45,
          trend: 'declining',
          category: 'navigational',
          devices: ['smartphone'],
          demographics: {
            age: '35+',
            gender: 'all',
            location: 'all'
          },
          seasonality: 60,
          opportunityScore: 65
        }
      ];

      setTrends(mockTrends);
      toast({
        title: "Trend Analysis Complete",
        description: `Identified ${mockTrends.length} key voice search trends`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze voice search trends",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const optimizeForVoiceSearch = async () => {
    if (!contentInput.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter content to optimize",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const mockOptimization: ContentOptimization = {
        currentContent: contentInput,
        optimizedContent: `${contentInput}

## Voice Search Optimized Version

### Key Improvements:
- **Natural Language**: More conversational tone and sentence structure
- **Question-Based Content**: Added FAQ section and direct answers
- **Local Optimization**: Included location-specific information
- **Featured Snippet Ready**: Structured for Google's featured snippets
- **Mobile-Friendly**: Shorter paragraphs and easier to read on mobile devices

### Frequently Asked Questions:
**Q: What is the main benefit of this approach?**
A: The main benefit is improved visibility in voice search results and better user experience.

**Q: How does this help with local SEO?**
A: By including location-specific keywords and information, you'll rank better for local voice searches.

**Q: What devices are most important for voice search?**
A: Smartphones and smart speakers are the primary devices used for voice searches.

---

*This content has been optimized for voice search using AI-powered natural language processing.*`,
        improvements: [
          'Added natural language structure',
          'Included question-based content',
          'Optimized for featured snippets',
          'Improved mobile readability',
          'Added local SEO elements'
        ],
        score: {
          overall: 85,
          readability: 88,
          conversational: 92,
          naturalLanguage: 86,
          localSeo: 78,
          technical: 82
        },
        recommendations: [
          'Add more FAQ sections',
          'Include natural language variations',
          'Optimize page loading speed',
          'Implement structured data markup',
          'Create location-specific content'
        ]
      };

      setOptimizationResult(mockOptimization);
      toast({
        title: "Content Optimization Complete",
        description: "Optimized content for voice search"
      });
    } catch (error) {
      toast({
        title: "Optimization Failed",
        description: "Failed to optimize content",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const analyzeDevices = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockDevices: VoiceSearchDevice[] = [
        {
          device: 'Smartphone',
          marketShare: 65,
          growth: 12,
          keyFeatures: ['Mobile-first', 'Location-aware', 'Personal assistant integration'],
          optimizationTips: [
            'Optimize for mobile-first indexing',
            'Improve page loading speed',
            'Use responsive design',
            'Implement AMP where appropriate'
          ],
          popularQueries: [
            'near me',
            'directions to',
            'call',
            'open now',
            'how to'
          ]
        },
        {
          device: 'Smart Speaker',
          marketShare: 25,
          growth: 35,
          keyFeatures: ['Hands-free', 'Home-based', 'Multi-user support'],
          optimizationTips: [
            'Focus on informational content',
            'Create concise answers',
            'Optimize for featured snippets',
            'Use structured data markup'
          ],
          popularQueries: [
            'what is',
            'tell me about',
            'play',
            'weather',
            'news'
          ]
        },
        {
          device: 'Smart TV',
          marketShare: 7,
          growth: 28,
          keyFeatures: ['Large screen', 'Entertainment-focused', 'Voice remote'],
          optimizationTips: [
            'Optimize video content',
            'Create entertainment-focused content',
            'Use video transcripts',
            'Implement voice navigation'
          ],
          popularQueries: [
            'show me',
            'play movie',
            'what to watch',
            'actor information',
            'movie reviews'
          ]
        },
        {
          device: 'Wearable Devices',
          marketShare: 3,
          growth: 45,
          keyFeatures: ['On-the-go', 'Health-focused', 'Quick interactions'],
          optimizationTips: [
            'Create bite-sized content',
            'Focus on quick answers',
            'Optimize for health queries',
            'Use simple language'
          ],
          popularQueries: [
            'heart rate',
            'step count',
            'workout',
            'calories',
            'health tips'
          ]
        }
      ];

      setDeviceAnalysis(mockDevices);
      toast({
        title: "Device Analysis Complete",
        description: `Analyzed ${mockDevices.length} voice search device categories`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze devices",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const analyzeLocalVoiceSearch = async () => {
    if (!locationInput.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a location to analyze",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockLocalSearches: LocalVoiceSearch[] = [
        {
          query: 'restaurants near me',
          location: locationInput,
          intent: 'dining',
          volume: 45000,
          competition: 85,
          opportunity: 78,
          businessTypes: ['Restaurant', 'Cafe', 'Bar', 'Food Truck'],
          optimizationTips: [
            'Optimize Google My Business listing',
            'Include location-specific keywords',
            'Add customer reviews and ratings',
            'Create location-specific content'
          ],
          featuredSnippet: true
        },
        {
          query: 'gas stations near me',
          location: locationInput,
          intent: 'automotive',
          volume: 32000,
          competition: 72,
          opportunity: 82,
          businessTypes: ['Gas Station', 'Convenience Store', 'Auto Repair'],
          optimizationTips: [
            'Update business hours regularly',
            'Include real-time pricing information',
            'Add services and amenities',
            'Optimize for mobile maps'
          ],
          featuredSnippet: true
        },
        {
          query: 'doctors near me',
          location: locationInput,
          intent: 'healthcare',
          volume: 28000,
          competition: 88,
          opportunity: 85,
          businessTypes: ['Medical Clinic', 'Hospital', 'Pharmacy', 'Dental Office'],
          optimizationTips: [
            'Include insurance information',
            'Add appointment scheduling',
            'List services and specialties',
            'Include patient reviews'
          ],
          featuredSnippet: false
        },
        {
          query: 'shopping near me',
          location: locationInput,
          intent: 'retail',
          volume: 38000,
          competition: 80,
          opportunity: 75,
          businessTypes: ['Shopping Mall', 'Retail Store', 'Outlet', 'Boutique'],
          optimizationTips: [
            'Include store directory',
            'Add hours and contact info',
            'Feature current promotions',
            'Include parking information'
          ],
          featuredSnippet: true
        }
      ];

      setLocalSearches(mockLocalSearches);
      toast({
        title: "Local Analysis Complete",
        description: `Analyzed local voice search patterns for ${locationInput}`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze local voice search",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const generateVoiceSearchStrategy = async () => {
    if (!strategyData.businessType.trim() || !strategyData.targetAudience.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter business type and target audience",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2200));
      
      const mockStrategy: VoiceSearchStrategy[] = [
        {
          focusArea: 'Content Optimization',
          priority: 'high',
          impact: 90,
          effort: 70,
          timeline: '3-6 months',
          actions: [
            'Create FAQ pages for common voice queries',
            'Optimize existing content for natural language',
            'Add conversational content sections',
            'Implement structured data markup'
          ],
          kpis: [
            'Voice search traffic increase',
            'Featured snippet appearances',
            'Average ranking position',
            'Click-through rate'
          ],
          tools: [
            'SEMrush',
            'Ahrefs',
            'Google Search Console',
            'Schema markup generator'
          ]
        },
        {
          focusArea: 'Technical SEO',
          priority: 'high',
          impact: 85,
          effort: 80,
          timeline: '2-4 months',
          actions: [
            'Improve page loading speed',
            'Implement mobile-first design',
            'Optimize for Core Web Vitals',
            'Add SSL certificate'
          ],
          kpis: [
            'Page load time',
            'Mobile usability score',
            'Core Web Vitals scores',
            'Bounce rate'
          ],
          tools: [
            'Google PageSpeed Insights',
            'GTmetrix',
            'Mobile-Friendly Test',
            'Google Search Console'
          ]
        },
        {
          focusArea: 'Local SEO',
          priority: 'medium',
          impact: 80,
          effort: 60,
          timeline: '1-3 months',
          actions: [
            'Optimize Google My Business listing',
            'Create location-specific content',
            'Build local citations',
            'Encourage customer reviews'
          ],
          kpis: [
            'Local pack appearances',
            'Local search rankings',
            'Customer review count',
            'Local traffic share'
          ],
          tools: [
            'Google My Business',
            'BrightLocal',
            'Moz Local',
            'Review management software'
          ]
        },
        {
          focusArea: 'Schema Markup',
          priority: 'medium',
          impact: 75,
          effort: 50,
          timeline: '2-3 months',
          actions: [
            'Implement FAQ schema',
            'Add local business schema',
            'Create how-to schema',
            'Add product schema'
          ],
          kpis: [
            'Rich result appearances',
            'Structured data errors',
            'Click-through rate',
            'Search visibility'
          ],
          tools: [
            'Schema.org',
            'Google Structured Data Testing Tool',
            'Schema markup generators',
            'WordPress SEO plugins'
          ]
        }
      ];

      setGeneratedStrategy(mockStrategy);
      toast({
        title: "Strategy Generated",
        description: "Created comprehensive voice search optimization strategy"
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate voice search strategy",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getIntentColor = (intent: string) => {
    switch (intent) {
      case 'informational': return 'bg-blue-100 text-blue-800';
      case 'navigational': return 'bg-purple-100 text-purple-800';
      case 'transactional': return 'bg-green-100 text-green-800';
      case 'local': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'rising': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-500" />;
      default: return <Minus className="w-4 h-4 text-gray-500" />;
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Mic className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Voice Search Optimization</h1>
          <p className="text-muted-foreground">
            Advanced voice search analysis, content optimization, and strategy development
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="analyzer" className="flex items-center space-x-2">
            <Search className="h-4 w-4" />
            <span>Query Analyzer</span>
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center space-x-2">
            <TrendingIcon className="h-4 w-4" />
            <span>Trends</span>
          </TabsTrigger>
          <TabsTrigger value="optimizer" className="flex items-center space-x-2">
            <Zap className="h-4 w-4" />
            <span>Optimizer</span>
          </TabsTrigger>
          <TabsTrigger value="devices" className="flex items-center space-x-2">
            <Smartphone className="h-4 w-4" />
            <span>Devices</span>
          </TabsTrigger>
          <TabsTrigger value="local" className="flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span>Local</span>
          </TabsTrigger>
          <TabsTrigger value="strategy" className="flex items-center space-x-2">
            <TargetIcon className="h-4 w-4" />
            <span>Strategy</span>
          </TabsTrigger>
        </TabsList>

        {/* Voice Query Analyzer Tab */}
        <TabsContent value="analyzer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5" />
                <span>Voice Query Analysis</span>
              </CardTitle>
              <CardDescription>
                Analyze voice search queries to understand user intent and optimization opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="voice-queries">Voice Queries (one per line)</Label>
                <Textarea
                  id="voice-queries"
                  placeholder="What are the best restaurants near me?&#10;How do I fix a leaky faucet?&#10;Where can I buy organic groceries?"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  rows={6}
                />
              </div>
              <Button 
                onClick={analyzeVoiceQueries} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Search className="w-4 h-4 mr-2" />}
                Analyze Voice Queries
              </Button>
            </CardContent>
          </Card>

          {queryAnalysis && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Analysis Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Analysis Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{queryAnalysis.totalQueries}</div>
                      <div className="text-sm text-muted-foreground">Total Queries</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{queryAnalysis.averageVolume.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Avg Volume</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-2">Top Category</div>
                    <Badge variant="outline">{queryAnalysis.topCategory}</Badge>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-2">Intent Distribution</div>
                    <div className="space-y-2">
                      {Object.entries(queryAnalysis.intentDistribution).map(([intent, percentage]) => (
                        <div key={intent} className="flex justify-between items-center">
                          <span className="text-sm capitalize">{intent}</span>
                          <div className="flex items-center space-x-2">
                            <Progress value={percentage as number} className="w-16" />
                            <span className="text-sm">{percentage}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Opportunities */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Top Voice Query Opportunities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {voiceQueries
                      .sort((a, b) => b.opportunity - a.opportunity)
                      .slice(0, 5)
                      .map((query, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <div className="font-medium">{query.query}</div>
                              <div className="text-sm text-muted-foreground">
                                {query.volume.toLocaleString()} monthly searches
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Badge className={getIntentColor(query.intent)}>
                                {query.intent}
                              </Badge>
                              <Badge variant="outline">
                                {query.opportunity}% opportunity
                              </Badge>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 mb-3">
                            <div>
                              <div className="text-sm text-muted-foreground">Difficulty</div>
                              <div className="flex items-center space-x-2">
                                <Progress value={query.difficulty} className="flex-1" />
                                <span className="text-sm">{query.difficulty}%</span>
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">Category</div>
                              <div className="text-sm">{query.category}</div>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground mb-1">Suggestions</div>
                            <div className="flex flex-wrap gap-1">
                              {query.suggestions.slice(0, 3).map((suggestion, suggestionIndex) => (
                                <Badge key={suggestionIndex} variant="secondary" className="text-xs">
                                  {suggestion}
                                </Badge>
                              ))}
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

        {/* Voice Search Trends Tab */}
        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingIcon className="h-5 w-5" />
                <span>Voice Search Trends</span>
              </CardTitle>
              <CardDescription>
                Analyze current voice search trends and identify emerging opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="trend-category">Category</Label>
                  <Select value={trendFilters.category} onValueChange={(value) => setTrendFilters({...trendFilters, category: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="local">Local</SelectItem>
                      <SelectItem value="informational">Informational</SelectItem>
                      <SelectItem value="transactional">Transactional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="trend-direction">Trend Direction</Label>
                  <Select value={trendFilters.trend} onValueChange={(value) => setTrendFilters({...trendFilters, trend: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Directions</SelectItem>
                      <SelectItem value="rising">Rising</SelectItem>
                      <SelectItem value="stable">Stable</SelectItem>
                      <SelectItem value="declining">Declining</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="opportunity-level">Opportunity Level</Label>
                  <Select value={trendFilters.opportunity} onValueChange={(value) => setTrendFilters({...trendFilters, opportunity: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="high">High (80%+)</SelectItem>
                      <SelectItem value="medium">Medium (60-79%)</SelectItem>
                      <SelectItem value="low">Low (&lt;60%)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button 
                onClick={analyzeVoiceSearchTrends} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <TrendingIcon className="w-4 h-4 mr-2" />}
                Analyze Trends
              </Button>
            </CardContent>
          </Card>

          {trends.length > 0 && (
            <div className="space-y-4">
              {trends.map((trend, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{trend.keyword}</CardTitle>
                        <CardDescription>{trend.category} • {trend.demographics.age} • {trend.demographics.location}</CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getTrendIcon(trend.trend)}
                        <Badge variant="outline" className={getScoreColor(trend.opportunityScore)}>
                          {trend.opportunityScore}% opportunity
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Voice Share</div>
                        <div className="text-lg font-semibold">{trend.voiceShare}%</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Seasonality</div>
                        <div className="flex items-center space-x-2">
                          <Progress value={trend.seasonality} className="flex-1" />
                          <span className="text-sm">{trend.seasonality}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Devices</div>
                        <div className="text-sm">{trend.devices.join(', ')}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Growth</div>
                        <div className="flex items-center space-x-1">
                          {getTrendIcon(trend.trend)}
                          <span className="text-sm capitalize">{trend.trend}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Content Optimizer Tab */}
        <TabsContent value="optimizer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>Voice Search Content Optimization</span>
              </CardTitle>
              <CardDescription>
                Optimize your content for voice search with natural language and conversational elements
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="voice-content">Content to Optimize</Label>
                <Textarea
                  id="voice-content"
                  placeholder="Enter your content here for voice search optimization..."
                  value={contentInput}
                  onChange={(e) => setContentInput(e.target.value)}
                  rows={8}
                />
              </div>
              <Button 
                onClick={optimizeForVoiceSearch} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Zap className="w-4 h-4 mr-2" />}
                Optimize for Voice Search
              </Button>
            </CardContent>
          </Card>

          {optimizationResult && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Optimization Scores */}
              <Card>
                <CardHeader>
                  <CardTitle>Optimization Scores</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className={`text-4xl font-bold ${getScoreColor(optimizationResult.score.overall)}`}>
                      {optimizationResult.score.overall}%
                    </div>
                    <div className="text-sm text-muted-foreground">Overall Score</div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Readability</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={optimizationResult.score.readability} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(optimizationResult.score.readability)}`}>
                          {optimizationResult.score.readability}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Conversational</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={optimizationResult.score.conversational} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(optimizationResult.score.conversational)}`}>
                          {optimizationResult.score.conversational}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Natural Language</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={optimizationResult.score.naturalLanguage} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(optimizationResult.score.naturalLanguage)}`}>
                          {optimizationResult.score.naturalLanguage}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Local SEO</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={optimizationResult.score.localSeo} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(optimizationResult.score.localSeo)}`}>
                          {optimizationResult.score.localSeo}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Technical</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={optimizationResult.score.technical} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(optimizationResult.score.technical)}`}>
                          {optimizationResult.score.technical}%
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Improvements */}
              <Card>
                <CardHeader>
                  <CardTitle>Key Improvements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {optimizationResult.improvements.map((improvement, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{improvement}</span>
                      </div>
                    ))}
                  </div>
                  <Separator className="my-4" />
                  <div>
                    <div className="text-sm text-muted-foreground mb-2">Recommendations</div>
                    <div className="space-y-2">
                      {optimizationResult.recommendations.map((recommendation, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5" />
                          <span className="text-sm">{recommendation}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Optimized Content */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Optimized Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-muted p-4 rounded-lg max-h-96 overflow-y-auto">
                      <pre className="whitespace-pre-wrap text-sm">{optimizationResult.optimizedContent}</pre>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Device Analysis Tab */}
        <TabsContent value="devices" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Smartphone className="h-5 w-5" />
                <span>Voice Search Device Analysis</span>
              </CardTitle>
              <CardDescription>
                Analyze voice search patterns across different devices and optimize accordingly
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={analyzeDevices} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Smartphone className="w-4 h-4 mr-2" />}
                Analyze Device Patterns
              </Button>
            </CardContent>
          </Card>

          {deviceAnalysis.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {deviceAnalysis.map((device, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{device.device}</CardTitle>
                        <CardDescription>{device.marketShare}% market share</CardDescription>
                      </div>
                      <div className="flex items-center space-x-1">
                        {getTrendIcon(device.growth > 0 ? 'rising' : 'declining')}
                        <span className="text-sm">{device.growth > 0 ? '+' : ''}{device.growth}% growth</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Key Features</div>
                      <div className="flex flex-wrap gap-1">
                        {device.keyFeatures.map((feature, featureIndex) => (
                          <Badge key={featureIndex} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Popular Queries</div>
                      <div className="space-y-1">
                        {device.popularQueries.map((query, queryIndex) => (
                          <div key={queryIndex} className="text-sm flex items-center space-x-2">
                            <Mic className="w-3 h-3 text-blue-500" />
                            <span>{query}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Optimization Tips</div>
                      <ul className="space-y-1">
                        {device.optimizationTips.map((tip, tipIndex) => (
                          <li key={tipIndex} className="text-sm flex items-center space-x-1">
                            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                            <span>{tip}</span>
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

        {/* Local Voice Search Tab */}
        <TabsContent value="local" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Local Voice Search Analysis</span>
              </CardTitle>
              <CardDescription>
                Analyze local voice search patterns and optimize for location-based queries
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="Enter city, state, or region"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                />
              </div>
              <Button 
                onClick={analyzeLocalVoiceSearch} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <MapPin className="w-4 h-4 mr-2" />}
                Analyze Local Voice Search
              </Button>
            </CardContent>
          </Card>

          {localSearches.length > 0 && (
            <div className="space-y-4">
              {localSearches.map((search, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{search.query}</CardTitle>
                        <CardDescription>{search.location} • {search.intent}</CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline">
                          {search.volume.toLocaleString()} searches
                        </Badge>
                        {search.featuredSnippet && (
                          <Badge variant="outline" className="bg-green-100 text-green-800">
                            Featured Snippet
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Competition</div>
                        <div className="flex items-center space-x-2">
                          <Progress value={search.competition} className="flex-1" />
                          <span className="text-sm">{search.competition}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Opportunity</div>
                        <div className="flex items-center space-x-2">
                          <Progress value={search.opportunity} className="flex-1" />
                          <span className="text-sm">{search.opportunity}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Business Types</div>
                        <div className="text-sm">{search.businessTypes.slice(0, 2).join(', ')}</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Optimization Tips</div>
                      <ul className="space-y-1">
                        {search.optimizationTips.map((tip, tipIndex) => (
                          <li key={tipIndex} className="text-sm flex items-center space-x-1">
                            <Lightbulb className="w-4 h-4 text-yellow-500" />
                            <span>{tip}</span>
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

        {/* Strategy Generator Tab */}
        <TabsContent value="strategy" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TargetIcon className="h-5 w-5" />
                <span>Voice Search Strategy Generator</span>
              </CardTitle>
              <CardDescription>
                Generate a comprehensive voice search optimization strategy for your business
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="business-type">Business Type</Label>
                  <Input
                    id="business-type"
                    placeholder="e.g., Restaurant, E-commerce, Local Service"
                    value={strategyData.businessType}
                    onChange={(e) => setStrategyData({...strategyData, businessType: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="target-audience">Target Audience</Label>
                  <Input
                    id="target-audience"
                    placeholder="e.g., Local customers, Young professionals"
                    value={strategyData.targetAudience}
                    onChange={(e) => setStrategyData({...strategyData, targetAudience: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="goals">Business Goals</Label>
                  <Input
                    id="goals"
                    placeholder="e.g., Increase local visibility, Drive more calls"
                    value={strategyData.goals}
                    onChange={(e) => setStrategyData({...strategyData, goals: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="budget">Monthly Budget Range</Label>
                  <Input
                    id="budget"
                    placeholder="e.g., $1000-$5000"
                    value={strategyData.budget}
                    onChange={(e) => setStrategyData({...strategyData, budget: e.target.value})}
                  />
                </div>
              </div>
              <Button 
                onClick={generateVoiceSearchStrategy} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <TargetIcon className="w-4 h-4 mr-2" />}
                Generate Strategy
              </Button>
            </CardContent>
          </Card>

          {generatedStrategy.length > 0 && (
            <div className="space-y-4">
              {generatedStrategy.map((strategy, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{strategy.focusArea}</CardTitle>
                        <CardDescription>{strategy.timeline} timeline</CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Badge className={getPriorityColor(strategy.priority)}>
                          {strategy.priority} priority
                        </Badge>
                        <Badge variant="outline">
                          {strategy.impact}% impact
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Impact vs Effort</div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm">Impact</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={strategy.impact} className="flex-1" />
                              <span className="text-sm">{strategy.impact}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm">Effort</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={strategy.effort} className="flex-1" />
                              <span className="text-sm">{strategy.effort}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Recommended Tools</div>
                        <div className="flex flex-wrap gap-1">
                          {strategy.tools.map((tool, toolIndex) => (
                            <Badge key={toolIndex} variant="outline" className="text-xs">
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Key Actions</div>
                      <ul className="space-y-1">
                        {strategy.actions.map((action, actionIndex) => (
                          <li key={actionIndex} className="text-sm flex items-center space-x-1">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Key Performance Indicators</div>
                      <div className="flex flex-wrap gap-1">
                        {strategy.kpis.map((kpi, kpiIndex) => (
                          <Badge key={kpiIndex} variant="secondary" className="text-xs">
                            {kpi}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}