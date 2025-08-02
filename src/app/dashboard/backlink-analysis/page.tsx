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
  Link, 
  ExternalLink, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Target, 
  Shield, 
  AlertTriangle,
  CheckCircle,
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
  Award,
  Star,
  Crown,
  Gem,
  Diamond,
  Building,
  Globe,
  Network,
  Database,
  Cpu,
  Zap,
  Search,
  Plus,
  Minus,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  PieChart,
  LineChart,
  AreaChart,
  ScatterChart,
  Radar,
  Target as TargetIcon,
  Users,
  Clock,
  Calendar,
  Mail,
  Phone,
  MapPin,
  FileText,
  Image,
  Video,
  MessageSquare,
  Hash,
  AtSign,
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
  Target as TargetIconComponent,
  Users as UsersIcon,
  Clock as ClockIcon,
  Calendar as CalendarIcon
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Backlink {
  id: string;
  sourceUrl: string;
  targetUrl: string;
  anchorText: string;
  linkType: 'dofollow' | 'nofollow' | 'sponsored' | 'ugc';
  domainAuthority: number;
  pageAuthority: number;
  spamScore: number;
  trustFlow: number;
  citationFlow: number;
  relevanceScore: number;
  trafficValue: number;
  firstSeen: string;
  lastChecked: string;
  status: 'active' | 'lost' | 'broken';
  category: string;
  language: string;
  location: string;
}

interface CompetitorBacklink {
  competitor: string;
  backlinkCount: number;
  referringDomains: number;
  domainAuthority: number;
  trustFlow: number;
  topAnchors: string[];
  newBacklinks: number;
  lostBacklinks: number;
  growthRate: number;
}

interface BacklinkOpportunity {
  id: string;
  sourceUrl: string;
  title: string;
  description: string;
  domainAuthority: number;
  relevanceScore: number;
  difficulty: number;
  estimatedValue: number;
  contactMethod: 'email' | 'form' | 'social' | 'guest-post';
  priority: 'high' | 'medium' | 'low';
  status: 'available' | 'contacted' | 'secured' | 'declined';
  outreachTemplate: string;
}

interface ToxicBacklink {
  id: string;
  sourceUrl: string;
  anchorText: string;
  spamScore: number;
  riskLevel: 'high' | 'medium' | 'low';
  reason: string;
  recommendation: 'remove' | 'disavow' | 'monitor';
  impact: number;
  discoveryDate: string;
}

interface AuthorityMetrics {
  domainAuthority: number;
  pageAuthority: number;
  trustFlow: number;
  citationFlow: number;
  spamScore: number;
  domainRating: number;
  ahrefsRank: number;
  semrushAuthority: number;
  majesticTrust: number;
  majesticCitation: number;
  mozRank: number;
  pageRank: number;
  alexaRank: number;
}

interface BacklinkTrend {
  date: string;
  totalBacklinks: number;
  newBacklinks: number;
  lostBacklinks: number;
  referringDomains: number;
  domainAuthority: number;
  trustFlow: number;
}

interface OutreachCampaign {
  id: string;
  name: string;
  target: string;
  status: 'active' | 'paused' | 'completed';
  sent: number;
  opened: number;
  replied: number;
  secured: number;
  conversionRate: number;
  startDate: string;
  endDate?: string;
}

export default function BacklinkAnalysisDashboard() {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const { toast } = useToast();

  // Backlink Analysis State
  const [backlinks, setBacklinks] = useState<Backlink[]>([]);
  const [authorityMetrics, setAuthorityMetrics] = useState<AuthorityMetrics | null>(null);
  const [backlinkTrends, setBacklinkTrends] = useState<BacklinkTrend[]>([]);

  // Competitor Analysis State
  const [competitorBacklinks, setCompetitorBacklinks] = useState<CompetitorBacklink[]>([]);
  const [competitorUrls, setCompetitorUrls] = useState('');

  // Opportunity Analysis State
  const [opportunities, setOpportunities] = useState<BacklinkOpportunity[]>([]);
  const [opportunityFilters, setOpportunityFilters] = useState({
    minDA: 20,
    maxDifficulty: 50,
    priority: 'all'
  });

  // Toxic Links State
  const [toxicBacklinks, setToxicBacklinks] = useState<ToxicBacklink[]>([]);

  // Outreach State
  const [outreachCampaigns, setOutreachCampaigns] = useState<OutreachCampaign[]>([]);

  const analyzeBacklinks = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock backlinks data
      const mockBacklinks: Backlink[] = [
        {
          id: '1',
          sourceUrl: 'https://example-blog.com/seo-guide',
          targetUrl: 'https://yoursite.com/page',
          anchorText: 'best seo practices',
          linkType: 'dofollow',
          domainAuthority: 65,
          pageAuthority: 58,
          spamScore: 2,
          trustFlow: 45,
          citationFlow: 52,
          relevanceScore: 85,
          trafficValue: 250,
          firstSeen: '2024-01-15',
          lastChecked: '2024-01-20',
          status: 'active',
          category: 'blog',
          language: 'en',
          location: 'US'
        },
        {
          id: '2',
          sourceUrl: 'https://news-site.com/tech-article',
          targetUrl: 'https://yoursite.com/page',
          anchorText: 'your brand name',
          linkType: 'dofollow',
          domainAuthority: 78,
          pageAuthority: 72,
          spamScore: 1,
          trustFlow: 62,
          citationFlow: 68,
          relevanceScore: 92,
          trafficValue: 1200,
          firstSeen: '2024-01-10',
          lastChecked: '2024-01-20',
          status: 'active',
          category: 'news',
          language: 'en',
          location: 'US'
        },
        {
          id: '3',
          sourceUrl: 'https://forum.com/discussion',
          targetUrl: 'https://yoursite.com/page',
          anchorText: 'click here',
          linkType: 'nofollow',
          domainAuthority: 45,
          pageAuthority: 38,
          spamScore: 8,
          trustFlow: 28,
          citationFlow: 35,
          relevanceScore: 65,
          trafficValue: 80,
          firstSeen: '2024-01-05',
          lastChecked: '2024-01-20',
          status: 'active',
          category: 'forum',
          language: 'en',
          location: 'US'
        }
      ];

      // Mock authority metrics
      const mockAuthority: AuthorityMetrics = {
        domainAuthority: 52,
        pageAuthority: 48,
        trustFlow: 38,
        citationFlow: 45,
        spamScore: 3,
        domainRating: 48,
        ahrefsRank: 45000,
        semrushAuthority: 55,
        majesticTrust: 38,
        majesticCitation: 45,
        mozRank: 4.2,
        pageRank: 3.8,
        alexaRank: 125000
      };

      // Mock trends data
      const mockTrends: BacklinkTrend[] = [
        { date: '2024-01-01', totalBacklinks: 1250, newBacklinks: 45, lostBacklinks: 12, referringDomains: 380, domainAuthority: 48, trustFlow: 35 },
        { date: '2024-01-08', totalBacklinks: 1283, newBacklinks: 52, lostBacklinks: 19, referringDomains: 392, domainAuthority: 49, trustFlow: 36 },
        { date: '2024-01-15', totalBacklinks: 1325, newBacklinks: 68, lostBacklinks: 26, referringDomains: 408, domainAuthority: 50, trustFlow: 37 },
        { date: '2024-01-22', totalBacklinks: 1389, newBacklinks: 89, lostBacklinks: 25, referringDomains: 425, domainAuthority: 51, trustFlow: 37 },
        { date: '2024-01-29', totalBacklinks: 1456, newBacklinks: 95, lostBacklinks: 28, referringDomains: 442, domainAuthority: 52, trustFlow: 38 }
      ];

      setBacklinks(mockBacklinks);
      setAuthorityMetrics(mockAuthority);
      setBacklinkTrends(mockTrends);

      toast({
        title: "Backlink Analysis Complete",
        description: `Analyzed ${mockBacklinks.length} backlinks and authority metrics`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze backlinks",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const analyzeCompetitors = async () => {
    if (!competitorUrls.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter competitor URLs",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1800));
      
      const urls = competitorUrls.split('\n').filter(url => url.trim());
      const mockCompetitorBacklinks: CompetitorBacklink[] = urls.map((url, index) => ({
        competitor: url.trim(),
        backlinkCount: Math.floor(Math.random() * 5000) + 1000,
        referringDomains: Math.floor(Math.random() * 500) + 100,
        domainAuthority: Math.floor(Math.random() * 30) + 40,
        trustFlow: Math.floor(Math.random() * 40) + 30,
        topAnchors: ['brand name', 'main keyword', 'click here'],
        newBacklinks: Math.floor(Math.random() * 100) + 20,
        lostBacklinks: Math.floor(Math.random() * 50) + 10,
        growthRate: Math.floor(Math.random() * 20) - 5
      }));

      setCompetitorBacklinks(mockCompetitorBacklinks);
      toast({
        title: "Competitor Analysis Complete",
        description: `Analyzed backlinks for ${mockCompetitorBacklinks.length} competitors`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze competitors",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const findOpportunities = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2200));
      
      const mockOpportunities: BacklinkOpportunity[] = [
        {
          id: '1',
          sourceUrl: 'https://industry-blog.com/guest-post',
          title: 'Industry Leader Blog',
          description: 'High-authority industry blog accepting guest posts on relevant topics',
          domainAuthority: 72,
          relevanceScore: 88,
          difficulty: 65,
          estimatedValue: 850,
          contactMethod: 'email',
          priority: 'high',
          status: 'available',
          outreachTemplate: 'Dear [Name], I noticed your blog covers [topic] and I have some valuable insights to share...'
        },
        {
          id: '2',
          sourceUrl: 'https://resource-site.com/add-url',
          title: 'Resource Directory',
          description: 'Comprehensive resource directory in your niche with high traffic',
          domainAuthority: 58,
          relevanceScore: 92,
          difficulty: 40,
          estimatedValue: 450,
          contactMethod: 'form',
          priority: 'medium',
          status: 'available',
          outreachTemplate: 'Hello, I would like to suggest my resource for your directory as it provides great value to your audience...'
        },
        {
          id: '3',
          sourceUrl: 'https://news-site.com/contribute',
          title: 'Industry News Site',
          description: 'Leading industry news site looking for expert contributions',
          domainAuthority: 85,
          relevanceScore: 95,
          difficulty: 80,
          estimatedValue: 1200,
          contactMethod: 'email',
          priority: 'high',
          status: 'available',
          outreachTemplate: 'Dear Editor, I am an expert in [field] and would like to contribute to your news platform...'
        }
      ];

      setOpportunities(mockOpportunities);
      toast({
        title: "Opportunity Analysis Complete",
        description: `Found ${mockOpportunities.length} backlink opportunities`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to find opportunities",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const analyzeToxicLinks = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockToxicLinks: ToxicBacklink[] = [
        {
          id: '1',
          sourceUrl: 'https://spam-site.com/bad-link',
          anchorText: 'cheap pills',
          spamScore: 85,
          riskLevel: 'high',
          reason: 'Site flagged for spam and malicious content',
          recommendation: 'disavow',
          impact: 75,
          discoveryDate: '2024-01-15'
        },
        {
          id: '2',
          sourceUrl: 'https://low-quality-blog.com/post',
          anchorText: 'click here now',
          spamScore: 65,
          riskLevel: 'medium',
          reason: 'Low-quality content and poor user experience',
          recommendation: 'monitor',
          impact: 45,
          discoveryDate: '2024-01-10'
        },
        {
          id: '3',
          sourceUrl: 'https://broken-link-site.com/page',
          anchorText: 'broken link',
          spamScore: 45,
          riskLevel: 'low',
          reason: 'Broken link returning 404 error',
          recommendation: 'remove',
          impact: 25,
          discoveryDate: '2024-01-20'
        }
      ];

      setToxicBacklinks(mockToxicLinks);
      toast({
        title: "Toxic Link Analysis Complete",
        description: `Identified ${mockToxicLinks.length} potentially harmful backlinks`
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze toxic links",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getLinkTypeColor = (type: string) => {
    switch (type) {
      case 'dofollow': return 'bg-green-100 text-green-800';
      case 'nofollow': return 'bg-gray-100 text-gray-800';
      case 'sponsored': return 'bg-blue-100 text-blue-800';
      case 'ugc': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'lost': return 'bg-red-100 text-red-800';
      case 'broken': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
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
    if (score >= 70) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSpamScoreColor = (score: number) => {
    if (score <= 10) return 'text-green-600';
    if (score <= 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Link className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Backlink Analysis & Authority Scoring</h1>
          <p className="text-muted-foreground">
            Comprehensive backlink analysis, competitor insights, and authority building strategies
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview" className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>Overview</span>
          </TabsTrigger>
          <TabsTrigger value="competitors" className="flex items-center space-x-2">
            <Target className="h-4 w-4" />
            <span>Competitors</span>
          </TabsTrigger>
          <TabsTrigger value="opportunities" className="flex items-center space-x-2">
            <Lightbulb className="h-4 w-4" />
            <span>Opportunities</span>
          </TabsTrigger>
          <TabsTrigger value="toxic" className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span>Toxic Links</span>
          </TabsTrigger>
          <TabsTrigger value="outreach" className="flex items-center space-x-2">
            <Mail className="h-4 w-4" />
            <span>Outreach</span>
          </TabsTrigger>
          <TabsTrigger value="authority" className="flex items-center space-x-2">
            <Award className="h-4 w-4" />
            <span>Authority</span>
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5" />
                <span>Backlink Analysis</span>
              </CardTitle>
              <CardDescription>
                Analyze your backlink profile and authority metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={analyzeBacklinks} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <BarChart3 className="w-4 h-4 mr-2" />}
                Analyze Backlinks
              </Button>
            </CardContent>
          </Card>

          {authorityMetrics && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Authority Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle>Authority Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${getScoreColor(authorityMetrics.domainAuthority)}`}>
                        {authorityMetrics.domainAuthority}
                      </div>
                      <div className="text-sm text-muted-foreground">Domain Authority</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${getScoreColor(authorityMetrics.trustFlow)}`}>
                        {authorityMetrics.trustFlow}
                      </div>
                      <div className="text-sm text-muted-foreground">Trust Flow</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${getScoreColor(authorityMetrics.pageAuthority)}`}>
                        {authorityMetrics.pageAuthority}
                      </div>
                      <div className="text-sm text-muted-foreground">Page Authority</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${getSpamScoreColor(authorityMetrics.spamScore)}`}>
                        {authorityMetrics.spamScore}
                      </div>
                      <div className="text-sm text-muted-foreground">Spam Score</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Citation Flow</span>
                      <span className="font-medium">{authorityMetrics.citationFlow}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Domain Rating</span>
                      <span className="font-medium">{authorityMetrics.domainRating}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Ahrefs Rank</span>
                      <span className="font-medium">#{authorityMetrics.ahrefsRank.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Backlink Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Backlink Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {backlinkTrends.slice(-4).map((trend, index) => (
                      <div key={index} className="border rounded-lg p-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">{trend.date}</span>
                          <div className="flex space-x-2">
                            <Badge variant="outline">
                              {trend.totalBacklinks} links
                            </Badge>
                            <Badge variant="outline">
                              {trend.referringDomains} domains
                            </Badge>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="flex items-center space-x-1">
                            <TrendingUp className="w-3 h-3 text-green-500" />
                            <span>+{trend.newBacklinks} new</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <TrendingDown className="w-3 h-3 text-red-500" />
                            <span>-{trend.lostBacklinks} lost</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Award className="w-3 h-3 text-blue-500" />
                            <span>DA {trend.domainAuthority}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Backlinks */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Backlinks</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {backlinks.slice(0, 5).map((backlink) => (
                      <div key={backlink.id} className="border rounded-lg p-3">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="font-medium text-sm">{backlink.sourceUrl}</div>
                            <div className="text-xs text-muted-foreground">{backlink.anchorText}</div>
                          </div>
                          <div className="flex space-x-1">
                            <Badge className={getLinkTypeColor(backlink.linkType)}>
                              {backlink.linkType}
                            </Badge>
                            <Badge className={getStatusColor(backlink.status)}>
                              {backlink.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>DA: {backlink.domainAuthority}</div>
                          <div>TF: {backlink.trustFlow}</div>
                          <div>Relevance: {backlink.relevanceScore}%</div>
                          <div>Traffic: {backlink.trafficValue}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Competitors Tab */}
        <TabsContent value="competitors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>Competitor Backlink Analysis</span>
              </CardTitle>
              <CardDescription>
                Analyze competitor backlink profiles and identify gap opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="competitor-urls">Competitor URLs (one per line)</Label>
                <Textarea
                  id="competitor-urls"
                  placeholder="https://competitor1.com&#10;https://competitor2.com"
                  value={competitorUrls}
                  onChange={(e) => setCompetitorUrls(e.target.value)}
                  rows={4}
                />
              </div>
              <Button 
                onClick={analyzeCompetitors} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Target className="w-4 h-4 mr-2" />}
                Analyze Competitors
              </Button>
            </CardContent>
          </Card>

          {competitorBacklinks.length > 0 && (
            <div className="space-y-4">
              {competitorBacklinks.map((competitor, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{competitor.competitor}</CardTitle>
                        <CardDescription>Competitor backlink analysis</CardDescription>
                      </div>
                      <div className="flex items-center space-x-1">
                        {competitor.growthRate > 0 ? (
                          <TrendingUp className="w-4 h-4 text-green-500" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-500" />
                        )}
                        <span className="text-sm">{competitor.growthRate > 0 ? '+' : ''}{competitor.growthRate}%</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{competitor.backlinkCount.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Total Backlinks</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{competitor.referringDomains.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Referring Domains</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${getScoreColor(competitor.domainAuthority)}`}>
                          {competitor.domainAuthority}
                        </div>
                        <div className="text-sm text-muted-foreground">Domain Authority</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${getScoreColor(competitor.trustFlow)}`}>
                          {competitor.trustFlow}
                        </div>
                        <div className="text-sm text-muted-foreground">Trust Flow</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">New Backlinks</div>
                        <div className="text-lg font-semibold text-green-600">+{competitor.newBacklinks}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Lost Backlinks</div>
                        <div className="text-lg font-semibold text-red-600">-{competitor.lostBacklinks}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Top Anchors</div>
                        <div className="text-sm">{competitor.topAnchors.slice(0, 2).join(', ')}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Opportunities Tab */}
        <TabsContent value="opportunities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5" />
                <span>Backlink Opportunities</span>
              </CardTitle>
              <CardDescription>
                Discover high-quality backlink opportunities and outreach prospects
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="min-da">Minimum Domain Authority</Label>
                  <Input
                    id="min-da"
                    type="number"
                    placeholder="20"
                    value={opportunityFilters.minDA}
                    onChange={(e) => setOpportunityFilters({...opportunityFilters, minDA: parseInt(e.target.value) || 20})}
                  />
                </div>
                <div>
                  <Label htmlFor="max-difficulty">Maximum Difficulty</Label>
                  <Input
                    id="max-difficulty"
                    type="number"
                    placeholder="50"
                    value={opportunityFilters.maxDifficulty}
                    onChange={(e) => setOpportunityFilters({...opportunityFilters, maxDifficulty: parseInt(e.target.value) || 50})}
                  />
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={opportunityFilters.priority} onValueChange={(value) => setOpportunityFilters({...opportunityFilters, priority: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button 
                onClick={findOpportunities} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Lightbulb className="w-4 h-4 mr-2" />}
                Find Opportunities
              </Button>
            </CardContent>
          </Card>

          {opportunities.length > 0 && (
            <div className="space-y-4">
              {opportunities.map((opportunity) => (
                <Card key={opportunity.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{opportunity.title}</CardTitle>
                        <CardDescription>{opportunity.sourceUrl}</CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Badge className={getPriorityColor(opportunity.priority)}>
                          {opportunity.priority} priority
                        </Badge>
                        <Badge variant="outline">
                          ${opportunity.estimatedValue} value
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm">{opportunity.description}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Domain Authority</div>
                        <div className={`text-lg font-semibold ${getScoreColor(opportunity.domainAuthority)}`}>
                          {opportunity.domainAuthority}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Relevance Score</div>
                        <div className="flex items-center space-x-2">
                          <Progress value={opportunity.relevanceScore} className="flex-1" />
                          <span className="text-sm">{opportunity.relevanceScore}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Difficulty</div>
                        <div className="flex items-center space-x-2">
                          <Progress value={opportunity.difficulty} className="flex-1" />
                          <span className="text-sm">{opportunity.difficulty}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Contact Method</div>
                        <div className="text-sm capitalize">{opportunity.contactMethod}</div>
                      </div>
                    </div>
                    <div className="bg-muted p-3 rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Outreach Template</div>
                      <div className="text-sm">{opportunity.outreachTemplate}</div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Template
                      </Button>
                      <Button size="sm" variant="outline">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Visit Site
                      </Button>
                      <Button size="sm">
                        <Mail className="w-4 h-4 mr-2" />
                        Start Outreach
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Toxic Links Tab */}
        <TabsContent value="toxic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Toxic Backlink Analysis</span>
              </CardTitle>
              <CardDescription>
                Identify and analyze potentially harmful backlinks that could impact your SEO
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={analyzeToxicLinks} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <AlertTriangle className="w-4 h-4 mr-2" />}
                Analyze Toxic Links
              </Button>
            </CardContent>
          </Card>

          {toxicBacklinks.length > 0 && (
            <div className="space-y-4">
              {toxicBacklinks.map((toxicLink) => (
                <Card key={toxicLink.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{toxicLink.sourceUrl}</CardTitle>
                        <CardDescription>Anchor: {toxicLink.anchorText}</CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Badge className={getRiskColor(toxicLink.riskLevel)}>
                          {toxicLink.riskLevel} risk
                        </Badge>
                        <Badge variant="outline">
                          {toxicLink.recommendation}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Spam Score</div>
                        <div className={`text-lg font-semibold ${getSpamScoreColor(toxicLink.spamScore)}`}>
                          {toxicLink.spamScore}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Impact</div>
                        <div className="flex items-center space-x-2">
                          <Progress value={toxicLink.impact} className="flex-1" />
                          <span className="text-sm">{toxicLink.impact}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Discovered</div>
                        <div className="text-sm">{toxicLink.discoveryDate}</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Reason</div>
                      <div className="text-sm">{toxicLink.reason}</div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Visit Link
                      </Button>
                      <Button size="sm" variant="destructive">
                        <Shield className="w-4 h-4 mr-2" />
                        Disavow
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        Monitor
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Outreach Tab */}
        <TabsContent value="outreach" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>Outreach Campaigns</span>
              </CardTitle>
              <CardDescription>
                Manage your backlink outreach campaigns and track performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Outreach Campaign Management</h3>
                <p className="text-muted-foreground mb-4">
                  Create and manage outreach campaigns to acquire high-quality backlinks
                </p>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Campaign
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Authority Tab */}
        <TabsContent value="authority" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Authority Building Strategies</span>
              </CardTitle>
              <CardDescription>
                Advanced strategies and techniques for building domain authority
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Content-Driven Authority Building</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Create comprehensive, data-driven content</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Develop original research and case studies</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Build industry-defining resource pages</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Create shareable infographics and visual content</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Technical Authority Signals</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Optimize site speed and Core Web Vitals</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Implement HTTPS and security best practices</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Ensure mobile-first optimization</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Maintain clean site architecture</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Relationship Building</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Engage with industry influencers</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Participate in industry events and conferences</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Collaborate with complementary businesses</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Build strategic partnerships</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Brand Authority</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Develop consistent brand messaging</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Build social media presence</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Collect and showcase customer testimonials</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Earn media coverage and PR mentions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}