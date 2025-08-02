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
  FileText, 
  Brain, 
  Target, 
  BarChart3, 
  Zap, 
  CheckCircle, 
  AlertTriangle,
  Lightbulb,
  Search,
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
  MessageSquare,
  Mic,
  Image,
  Video,
  Link,
  Hash,
  Type,
  AlignLeft,
  List,
  Grid,
  Layers,
  Network,
  Database,
  Cpu,
  Sparkles,
  PenTool,
  FileSearch,
  Target as TargetIcon,
  Globe,
  Users,
  Clock,
  Calendar
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ContentScore {
  overall: number;
  readability: number;
  seo: number;
  engagement: number;
  semantic: number;
  technical: number;
}

interface KeywordAnalysis {
  keyword: string;
  density: number;
  prominence: number;
  position: number;
  variations: string[];
  suggestions: string[];
}

interface SemanticEntity {
  name: string;
  type: string;
  salience: number;
  mentions: number;
  sentiment: string;
  importance: number;
  recommendations: string[];
}

interface TopicCluster {
  topic: string;
  weight: number;
  keywords: string[];
  entities: string[];
  coverage: number;
  recommendation: string;
  relatedTopics: string[];
}

interface ContentGap {
  type: 'structure' | 'content' | 'semantic' | 'technical' | 'multimedia';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  impact: number;
  effort: number;
  recommendations: string[];
  examples: string[];
}

interface OptimizationSuggestion {
  type: 'readability' | 'seo' | 'semantic' | 'technical' | 'engagement';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  impact: number;
  implementation: string;
  examples: string[];
}

interface CompetitorContent {
  url: string;
  title: string;
  wordCount: number;
  readabilityScore: number;
  seoScore: number;
  keyFeatures: string[];
  structure: string[];
  topics: string[];
  strengths: string[];
  weaknesses: string[];
}

interface ContentBrief {
  targetKeyword: string;
  searchIntent: 'informational' | 'commercial' | 'navigational' | 'transactional';
  targetAudience: string;
  contentGoals: string[];
  keyTopics: string[];
  wordCountTarget: number;
  structure: string[];
  competitorInsights: string[];
  optimizationTips: string[];
}

export default function ContentOptimizationDashboard() {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('analyzer');
  const { toast } = useToast();

  // Content Analyzer State
  const [contentInput, setContentInput] = useState('');
  const [contentScore, setContentScore] = useState<ContentScore | null>(null);
  const [keywordAnalysis, setKeywordAnalysis] = useState<KeywordAnalysis[]>([]);
  const [semanticEntities, setSemanticEntities] = useState<SemanticEntity[]>([]);
  const [topicClusters, setTopicClusters] = useState<TopicCluster[]>([]);
  const [contentGaps, setContentGaps] = useState<ContentGap[]>([]);

  // Content Optimizer State
  const [optimizationSuggestions, setOptimizationSuggestions] = useState<OptimizationSuggestion[]>([]);
  const [optimizedContent, setOptimizedContent] = useState('');
  const [optimizationLevel, setOptimizationLevel] = useState('balanced');

  // Competitor Analysis State
  const [competitorContent, setCompetitorContent] = useState<CompetitorContent[]>([]);
  const [competitorUrls, setCompetitorUrls] = useState('');
  const [targetKeyword, setTargetKeyword] = useState('');

  // Content Brief Generator State
  const [briefData, setBriefData] = useState({
    keyword: '',
    audience: '',
    goals: '',
    wordCount: 1500
  });
  const [generatedBrief, setGeneratedBrief] = useState<ContentBrief | null>(null);

  // AI Content Assistant State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [contentType, setContentType] = useState('blog-post');

  const analyzeContent = async () => {
    if (!contentInput.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter content to analyze",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock content score
      const mockScore: ContentScore = {
        overall: 78,
        readability: 82,
        seo: 75,
        engagement: 71,
        semantic: 85,
        technical: 77
      };

      // Mock keyword analysis
      const mockKeywords: KeywordAnalysis[] = [
        {
          keyword: 'seo optimization',
          density: 2.1,
          prominence: 85,
          position: 1,
          variations: ['search engine optimization', 'SEO', 'optimize for search'],
          suggestions: ['Include in H1 heading', 'Add in first paragraph', 'Use in meta description']
        },
        {
          keyword: 'content strategy',
          density: 1.8,
          prominence: 72,
          position: 2,
          variations: ['content marketing', 'content plan', 'strategy development'],
          suggestions: ['Include in subheadings', 'Add related LSI keywords', 'Create dedicated section']
        },
        {
          keyword: 'digital marketing',
          density: 1.2,
          prominence: 65,
          position: 3,
          variations: ['online marketing', 'internet marketing', 'web marketing'],
          suggestions: ['Increase frequency', 'Add in conclusion', 'Include in examples']
        }
      ];

      // Mock semantic entities
      const mockEntities: SemanticEntity[] = [
        {
          name: 'Search Engine Optimization',
          type: 'CONCEPT',
          salience: 0.85,
          mentions: 8,
          sentiment: 'positive',
          importance: 95,
          recommendations: ['Expand with examples', 'Add statistics', 'Include case studies']
        },
        {
          name: 'Content Marketing',
          type: 'CONCEPT',
          salience: 0.72,
          mentions: 6,
          sentiment: 'neutral',
          importance: 82,
          recommendations: ['Define clearly', 'Add best practices', 'Include metrics']
        },
        {
          name: 'Google Algorithm',
          type: 'ORGANIZATION',
          salience: 0.68,
          mentions: 4,
          sentiment: 'neutral',
          importance: 78,
          recommendations: ['Explain updates', 'Add impact analysis', 'Include adaptation strategies']
        }
      ];

      // Mock topic clusters
      const mockTopics: TopicCluster[] = [
        {
          topic: 'Technical SEO',
          weight: 0.35,
          keywords: ['technical seo', 'site speed', 'mobile optimization', 'schema markup'],
          entities: ['Google', 'Core Web Vitals', 'Schema.org'],
          coverage: 75,
          recommendation: 'Expand technical SEO section with more detailed implementation guides',
          relatedTopics: ['On-Page SEO', 'Site Architecture', 'Performance Optimization']
        },
        {
          topic: 'Content Strategy',
          weight: 0.28,
          keywords: ['content strategy', 'content planning', 'content calendar', 'content distribution'],
          entities: ['Content Marketing Institute', 'HubSpot', 'Content Marketing'],
          coverage: 82,
          recommendation: 'Add more specific content strategy examples and templates',
          relatedTopics: ['Content Creation', 'Content Promotion', 'Content Analytics']
        },
        {
          topic: 'Keyword Research',
          weight: 0.22,
          keywords: ['keyword research', 'keyword analysis', 'long-tail keywords', 'keyword intent'],
          entities: ['Google Keyword Planner', 'SEMrush', 'Ahrefs'],
          coverage: 68,
          recommendation: 'Include advanced keyword research techniques and tools',
          relatedTopics: ['Competitor Analysis', 'Search Intent', 'Content Optimization']
        }
      ];

      // Mock content gaps
      const mockGaps: ContentGap[] = [
        {
          type: 'structure',
          title: 'Missing Table of Contents',
          description: 'Content lacks a structured table of contents for better navigation',
          priority: 'medium',
          impact: 65,
          effort: 20,
          recommendations: ['Add clickable table of contents', 'Include anchor links', 'Make it sticky for long content'],
          examples: ['Wikipedia-style TOC', 'Expandable sections', 'Progress indicators']
        },
        {
          type: 'content',
          title: 'Lack of Case Studies',
          description: 'Content would benefit from real-world examples and case studies',
          priority: 'high',
          impact: 85,
          effort: 60,
          recommendations: ['Add 2-3 relevant case studies', 'Include measurable results', 'Add expert quotes'],
          examples: ['Before/after scenarios', 'Success metrics', 'Client testimonials']
        },
        {
          type: 'semantic',
          title: 'Limited LSI Keywords',
          description: 'Content could benefit from more semantically related terms',
          priority: 'medium',
          impact: 70,
          effort: 30,
          recommendations: ['Research related terms', 'Add synonyms and variations', 'Include industry terminology'],
          examples: ['Related concepts', 'Industry jargon', 'Alternative terminology']
        }
      ];

      setContentScore(mockScore);
      setKeywordAnalysis(mockKeywords);
      setSemanticEntities(mockEntities);
      setTopicClusters(mockTopics);
      setContentGaps(mockGaps);

      toast({
        title: "Content Analysis Complete",
        description: "Analyzed content with comprehensive SEO and semantic analysis"
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze content",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const optimizeContent = async () => {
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
      
      const mockSuggestions: OptimizationSuggestion[] = [
        {
          type: 'readability',
          title: 'Improve Sentence Structure',
          description: 'Some sentences are too long and complex for optimal readability',
          priority: 'high',
          impact: 80,
          implementation: 'Break long sentences into shorter ones, use simpler language',
          examples: ['Original: "The implementation of comprehensive SEO strategies requires careful consideration of multiple factors including technical optimization, content quality, and user experience metrics." -> Improved: "Good SEO needs careful planning. Focus on three key areas: technical optimization, content quality, and user experience."']
        },
        {
          type: 'seo',
          title: 'Optimize Header Structure',
          description: 'Content needs better header hierarchy for SEO and readability',
          priority: 'high',
          impact: 85,
          implementation: 'Restructure headers with proper H1, H2, H3 hierarchy and include keywords',
          examples: ['Add H1 with main keyword', 'Use H2 for main sections', 'Include H3 for subsections']
        },
        {
          type: 'semantic',
          title: 'Add Semantic Keywords',
          description: 'Include more semantically related terms to improve topical authority',
          priority: 'medium',
          impact: 75,
          implementation: 'Research and add LSI keywords and related concepts',
          examples: ['Related terms', 'Synonyms', 'Industry-specific terminology']
        },
        {
          type: 'engagement',
          title: 'Add Interactive Elements',
          description: 'Content lacks interactive elements to increase user engagement',
          priority: 'medium',
          impact: 70,
          implementation: 'Add polls, quizzes, or interactive examples',
          examples: ['Interactive checklist', 'Self-assessment quiz', 'Calculator tool']
        }
      ];

      const mockOptimized = `${contentInput}

## Enhanced Content Structure

### Key Improvements Made:
- **Better Readability**: Shorter sentences and clearer paragraphs
- **SEO Optimization**: Improved keyword placement and header structure
- **Semantic Enhancement**: Added related terms and concepts
- **User Engagement**: Included interactive elements and examples

### Additional Resources:
- [Related Article 1](#)
- [Helpful Tool](#)
- [Download Template](#)

---

*This content has been optimized using AI-powered SEO analysis and semantic enhancement techniques.*`;

      setOptimizationSuggestions(mockSuggestions);
      setOptimizedContent(mockOptimized);

      toast({
        title: "Content Optimization Complete",
        description: "Generated optimization suggestions and enhanced content"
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

  const analyzeCompetitors = async () => {
    if (!competitorUrls.trim() || !targetKeyword.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter competitor URLs and target keyword",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const urls = competitorUrls.split('\n').filter(url => url.trim());
      const mockCompetitors: CompetitorContent[] = urls.map((url, index) => ({
        url: url.trim(),
        title: `Competitor ${index + 1} - ${targetKeyword} Guide`,
        wordCount: Math.floor(Math.random() * 2000) + 1000,
        readabilityScore: Math.floor(Math.random() * 30) + 70,
        seoScore: Math.floor(Math.random() * 25) + 75,
        keyFeatures: [
          'Comprehensive coverage',
          'Visual examples',
          'Step-by-step guides',
          'Expert insights'
        ],
        structure: [
          'Introduction',
          'Main sections',
          'Case studies',
          'Conclusion',
          'Resources'
        ],
        topics: [
          targetKeyword,
          'Related concepts',
          'Best practices',
          'Advanced techniques'
        ],
        strengths: [
          'Well-researched content',
          'Good structure',
          'Visual elements',
          'Regular updates'
        ],
        weaknesses: [
          'Lacking examples',
          'Outdated information',
          'Poor mobile experience',
          'Slow loading'
        ]
      }));

      setCompetitorContent(mockCompetitors);
      toast({
        title: "Competitor Analysis Complete",
        description: `Analyzed ${mockCompetitors.length} competitors`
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

  const generateContentBrief = async () => {
    if (!briefData.keyword.trim() || !briefData.audience.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter keyword and target audience",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1800));
      
      const mockBrief: ContentBrief = {
        targetKeyword: briefData.keyword,
        searchIntent: 'informational',
        targetAudience: briefData.audience,
        contentGoals: briefData.goals.split(',').map(g => g.trim()).filter(g => g),
        keyTopics: [
          briefData.keyword,
          'Best practices',
          'Common challenges',
          'Expert tips',
          'Future trends'
        ],
        wordCountTarget: briefData.wordCount,
        structure: [
          'Introduction (100-150 words)',
          'What is [keyword] (200-300 words)',
          'Benefits and importance (300-400 words)',
          'Step-by-step guide (500-600 words)',
          'Common mistakes (200-300 words)',
          'Expert tips (200-300 words)',
          'Conclusion (100-150 words)'
        ],
        competitorInsights: [
          'Top competitors focus on practical examples',
          'Video content performs well in this niche',
          'List-style articles get more shares',
          'Case studies increase credibility'
        ],
        optimizationTips: [
          'Include keyword in first 100 words',
          'Use H2 and H3 headers strategically',
          'Add internal links to related content',
          'Include relevant statistics and data',
          'Optimize for featured snippets'
        ]
      };

      setGeneratedBrief(mockBrief);
      toast({
        title: "Content Brief Generated",
        description: "Created comprehensive content brief with optimization guidelines"
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate content brief",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const generateAIContent = async () => {
    if (!aiPrompt.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a prompt for AI content generation",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2200));
      
      const mockResponse = `# AI-Generated ${contentType.replace('-', ' ').toUpperCase()}

## Based on your prompt: "${aiPrompt}"

### Introduction
This content has been generated using advanced AI technology to address your specific requirements. The following sections provide comprehensive coverage of the topic while maintaining high quality and SEO optimization.

### Key Points Covered:
- In-depth analysis of the main topic
- Practical examples and case studies
- Expert insights and recommendations
- Actionable strategies and implementation tips
- Future trends and developments

### Detailed Content

[This would contain the full AI-generated content based on your prompt, including proper structure, SEO optimization, and engaging elements...]

### Conclusion
The content has been optimized for both search engines and user experience, incorporating best practices for content marketing and SEO.

---

*Generated using SEO AI Pro's advanced content generation engine*`;

      setAiResponse(mockResponse);
      toast({
        title: "AI Content Generated",
        description: "Created AI-powered content based on your prompt"
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate AI content",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'readability': return <AlignLeft className="w-4 h-4" />;
      case 'seo': return <Target className="w-4 h-4" />;
      case 'semantic': return <Brain className="w-4 h-4" />;
      case 'technical': return <Settings className="w-4 h-4" />;
      case 'engagement': return <Users className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <FileText className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Content Optimization & Semantic Analysis</h1>
          <p className="text-muted-foreground">
            Advanced AI-powered content analysis, optimization, and semantic enhancement tools
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="analyzer" className="flex items-center space-x-2">
            <FileSearch className="h-4 w-4" />
            <span>Content Analyzer</span>
          </TabsTrigger>
          <TabsTrigger value="optimizer" className="flex items-center space-x-2">
            <Zap className="h-4 w-4" />
            <span>Content Optimizer</span>
          </TabsTrigger>
          <TabsTrigger value="competitors" className="flex items-center space-x-2">
            <Target className="h-4 w-4" />
            <span>Competitor Analysis</span>
          </TabsTrigger>
          <TabsTrigger value="brief" className="flex items-center space-x-2">
            <Edit className="h-4 w-4" />
            <span>Content Brief</span>
          </TabsTrigger>
          <TabsTrigger value="ai-assistant" className="flex items-center space-x-2">
            <Brain className="h-4 w-4" />
            <span>AI Assistant</span>
          </TabsTrigger>
        </TabsList>

        {/* Content Analyzer Tab */}
        <TabsContent value="analyzer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileSearch className="h-5 w-5" />
                <span>Content Analysis</span>
              </CardTitle>
              <CardDescription>
                Analyze content for SEO, readability, semantic richness, and engagement factors
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="content">Content to Analyze</Label>
                <Textarea
                  id="content"
                  placeholder="Enter your content here for comprehensive analysis..."
                  value={contentInput}
                  onChange={(e) => setContentInput(e.target.value)}
                  rows={8}
                />
              </div>
              <Button 
                onClick={analyzeContent} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <FileSearch className="w-4 h-4 mr-2" />}
                Analyze Content
              </Button>
            </CardContent>
          </Card>

          {contentScore && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Content Score */}
              <Card>
                <CardHeader>
                  <CardTitle>Content Score</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className={`text-4xl font-bold ${getScoreColor(contentScore.overall)}`}>
                      {contentScore.overall}%
                    </div>
                    <div className="text-sm text-muted-foreground">Overall Score</div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Readability</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={contentScore.readability} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(contentScore.readability)}`}>
                          {contentScore.readability}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">SEO</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={contentScore.seo} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(contentScore.seo)}`}>
                          {contentScore.seo}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Engagement</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={contentScore.engagement} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(contentScore.engagement)}`}>
                          {contentScore.engagement}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Semantic</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={contentScore.semantic} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(contentScore.semantic)}`}>
                          {contentScore.semantic}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Technical</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={contentScore.technical} className="w-20" />
                        <span className={`text-sm font-medium ${getScoreColor(contentScore.technical)}`}>
                          {contentScore.technical}%
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Keyword Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Keyword Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {keywordAnalysis.map((keyword, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="font-medium">{keyword.keyword}</div>
                            <div className="text-sm text-muted-foreground">
                              Position: #{keyword.position}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground">Density</div>
                            <div className="font-medium">{keyword.density}%</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm text-muted-foreground">Prominence</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={keyword.prominence} className="flex-1" />
                              <span className="text-sm">{keyword.prominence}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Variations</div>
                            <div className="text-sm">{keyword.variations.length} found</div>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Suggestions</div>
                          <div className="flex flex-wrap gap-1">
                            {keyword.suggestions.map((suggestion, suggestionIndex) => (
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

              {/* Semantic Entities */}
              <Card>
                <CardHeader>
                  <CardTitle>Semantic Entities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {semanticEntities.map((entity, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="font-medium">{entity.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {entity.type} • {entity.sentiment}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground">Importance</div>
                            <div className="font-medium">{entity.importance}%</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm text-muted-foreground">Salience</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={entity.salience * 100} className="flex-1" />
                              <span className="text-sm">{Math.round(entity.salience * 100)}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Mentions</div>
                            <div className="text-sm">{entity.mentions}</div>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Recommendations</div>
                          <ul className="space-y-1">
                            {entity.recommendations.map((rec, recIndex) => (
                              <li key={recIndex} className="text-sm flex items-center space-x-1">
                                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Topic Clusters */}
              <Card>
                <CardHeader>
                  <CardTitle>Topic Clusters</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topicClusters.map((topic, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="font-medium">{topic.topic}</div>
                            <div className="text-sm text-muted-foreground">
                              {topic.relatedTopics.length} related topics
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground">Weight</div>
                            <div className="font-medium">{Math.round(topic.weight * 100)}%</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm text-muted-foreground">Coverage</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={topic.coverage} className="flex-1" />
                              <span className="text-sm">{topic.coverage}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Keywords</div>
                            <div className="text-sm">{topic.keywords.length}</div>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground mb-1">
                          Recommendation: {topic.recommendation}
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {topic.keywords.slice(0, 3).map((keyword, keywordIndex) => (
                            <Badge key={keywordIndex} variant="outline" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Content Gaps */}
              <Card>
                <CardHeader>
                  <CardTitle>Content Gaps</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {contentGaps.map((gap, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="font-medium">{gap.title}</div>
                            <div className="text-sm text-muted-foreground">{gap.description}</div>
                          </div>
                          <Badge className={getPriorityColor(gap.priority)}>
                            {gap.priority}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm text-muted-foreground">Impact</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={gap.impact} className="flex-1" />
                              <span className="text-sm">{gap.impact}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Effort</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={gap.effort} className="flex-1" />
                              <span className="text-sm">{gap.effort}%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Recommendations</div>
                          <div className="flex flex-wrap gap-1">
                            {gap.recommendations.map((rec, recIndex) => (
                              <Badge key={recIndex} variant="secondary" className="text-xs">
                                {rec}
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

        {/* Content Optimizer Tab */}
        <TabsContent value="optimizer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>Content Optimization</span>
              </CardTitle>
              <CardDescription>
                Generate optimization suggestions and create enhanced versions of your content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="optimize-content">Content to Optimize</Label>
                <Textarea
                  id="optimize-content"
                  placeholder="Enter content you want to optimize..."
                  value={contentInput}
                  onChange={(e) => setContentInput(e.target.value)}
                  rows={8}
                />
              </div>
              <div>
                <Label htmlFor="optimization-level">Optimization Level</Label>
                <Select value={optimizationLevel} onValueChange={setOptimizationLevel}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="conservative">Conservative</SelectItem>
                    <SelectItem value="balanced">Balanced</SelectItem>
                    <SelectItem value="aggressive">Aggressive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                onClick={optimizeContent} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Zap className="w-4 h-4 mr-2" />}
                Optimize Content
              </Button>
            </CardContent>
          </Card>

          {optimizationSuggestions.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Optimization Suggestions */}
              <Card>
                <CardHeader>
                  <CardTitle>Optimization Suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {optimizationSuggestions.map((suggestion, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-start space-x-2 mb-3">
                          {getTypeIcon(suggestion.type)}
                          <div className="flex-1">
                            <div className="font-medium">{suggestion.title}</div>
                            <div className="text-sm text-muted-foreground">{suggestion.description}</div>
                          </div>
                          <Badge className={getPriorityColor(suggestion.priority)}>
                            {suggestion.priority}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm text-muted-foreground">Impact</div>
                            <div className="flex items-center space-x-2">
                              <Progress value={suggestion.impact} className="flex-1" />
                              <span className="text-sm">{suggestion.impact}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Type</div>
                            <div className="text-sm capitalize">{suggestion.type}</div>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Implementation</div>
                          <div className="text-sm">{suggestion.implementation}</div>
                        </div>
                        {suggestion.examples.length > 0 && (
                          <div className="mt-2">
                            <div className="text-sm text-muted-foreground mb-1">Examples</div>
                            <div className="text-xs bg-muted p-2 rounded">
                              {suggestion.examples[0]}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Optimized Content */}
              <Card>
                <CardHeader>
                  <CardTitle>Optimized Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-muted p-4 rounded-lg max-h-96 overflow-y-auto">
                      <pre className="whitespace-pre-wrap text-sm">{optimizedContent}</pre>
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

        {/* Competitor Analysis Tab */}
        <TabsContent value="competitors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>Competitor Content Analysis</span>
              </CardTitle>
              <CardDescription>
                Analyze competitor content strategies and identify opportunities to outperform them
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="competitor-urls">Competitor URLs (one per line)</Label>
                  <Textarea
                    id="competitor-urls"
                    placeholder="https://competitor1.com/page&#10;https://competitor2.com/page"
                    value={competitorUrls}
                    onChange={(e) => setCompetitorUrls(e.target.value)}
                    rows={4}
                  />
                </div>
                <div>
                  <Label htmlFor="target-keyword">Target Keyword</Label>
                  <Input
                    id="target-keyword"
                    placeholder="Enter target keyword"
                    value={targetKeyword}
                    onChange={(e) => setTargetKeyword(e.target.value)}
                  />
                </div>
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

          {competitorContent.length > 0 && (
            <div className="space-y-4">
              {competitorContent.map((competitor, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{competitor.title}</CardTitle>
                        <CardDescription>{competitor.url}</CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline">
                          {competitor.wordCount} words
                        </Badge>
                        <Badge variant="outline" className={getScoreColor(competitor.readabilityScore)}>
                          {competitor.readabilityScore}% readability
                        </Badge>
                        <Badge variant="outline" className={getScoreColor(competitor.seoScore)}>
                          {competitor.seoScore}% SEO
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Key Features</div>
                        <div className="space-y-1">
                          {competitor.keyFeatures.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Content Structure</div>
                        <div className="flex flex-wrap gap-1">
                          {competitor.structure.map((item, itemIndex) => (
                            <Badge key={itemIndex} variant="secondary" className="text-xs">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Strengths</div>
                        <div className="space-y-1">
                          {competitor.strengths.map((strength, strengthIndex) => (
                            <div key={strengthIndex} className="flex items-center space-x-2 text-sm">
                              <Star className="w-4 h-4 text-yellow-500" />
                              <span>{strength}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Weaknesses</div>
                        <div className="space-y-1">
                          {competitor.weaknesses.map((weakness, weaknessIndex) => (
                            <div key={weaknessIndex} className="flex items-center space-x-2 text-sm">
                              <AlertTriangle className="w-4 h-4 text-red-500" />
                              <span>{weakness}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Topics Covered</div>
                      <div className="flex flex-wrap gap-1">
                        {competitor.topics.map((topic, topicIndex) => (
                          <Badge key={topicIndex} variant="outline" className="text-xs">
                            {topic}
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

        {/* Content Brief Tab */}
        <TabsContent value="brief" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Edit className="h-5 w-5" />
                <span>Content Brief Generator</span>
              </CardTitle>
              <CardDescription>
                Generate comprehensive content briefs with SEO guidelines and structure recommendations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="brief-keyword">Target Keyword</Label>
                  <Input
                    id="brief-keyword"
                    placeholder="Enter target keyword"
                    value={briefData.keyword}
                    onChange={(e) => setBriefData({...briefData, keyword: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="brief-audience">Target Audience</Label>
                  <Input
                    id="brief-audience"
                    placeholder="e.g., Marketing professionals, small business owners"
                    value={briefData.audience}
                    onChange={(e) => setBriefData({...briefData, audience: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="brief-goals">Content Goals (comma-separated)</Label>
                  <Input
                    id="brief-goals"
                    placeholder="educate, convert, build authority"
                    value={briefData.goals}
                    onChange={(e) => setBriefData({...briefData, goals: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="brief-wordcount">Target Word Count</Label>
                  <Input
                    id="brief-wordcount"
                    type="number"
                    placeholder="1500"
                    value={briefData.wordCount}
                    onChange={(e) => setBriefData({...briefData, wordCount: parseInt(e.target.value) || 1500})}
                  />
                </div>
              </div>
              <Button 
                onClick={generateContentBrief} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Edit className="w-4 h-4 mr-2" />}
                Generate Content Brief
              </Button>
            </CardContent>
          </Card>

          {generatedBrief && (
            <Card>
              <CardHeader>
                <CardTitle>Generated Content Brief</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Target Keyword</h4>
                    <p className="text-sm">{generatedBrief.targetKeyword}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Search Intent</h4>
                    <Badge variant="outline">{generatedBrief.searchIntent}</Badge>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Target Audience</h4>
                    <p className="text-sm">{generatedBrief.targetAudience}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Word Count Target</h4>
                    <p className="text-sm">{generatedBrief.wordCountTarget} words</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Content Goals</h4>
                  <div className="flex flex-wrap gap-2">
                    {generatedBrief.contentGoals.map((goal, index) => (
                      <Badge key={index} variant="secondary">{goal}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Key Topics</h4>
                  <div className="flex flex-wrap gap-2">
                    {generatedBrief.keyTopics.map((topic, index) => (
                      <Badge key={index} variant="outline">{topic}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Recommended Structure</h4>
                  <div className="space-y-2">
                    {generatedBrief.structure.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Competitor Insights</h4>
                  <ul className="space-y-1">
                    {generatedBrief.competitorInsights.map((insight, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <Target className="w-4 h-4 text-blue-500" />
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Optimization Tips</h4>
                  <ul className="space-y-1">
                    {generatedBrief.optimizationTips.map((tip, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <Lightbulb className="w-4 h-4 text-yellow-500" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Brief
                  </Button>
                  <Button size="sm" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button size="sm" variant="outline">
                    <Share className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* AI Assistant Tab */}
        <TabsContent value="ai-assistant" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5" />
                <span>AI Content Assistant</span>
              </CardTitle>
              <CardDescription>
                Generate AI-powered content, get writing suggestions, and optimize with advanced AI
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="content-type">Content Type</Label>
                  <Select value={contentType} onValueChange={setContentType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blog-post">Blog Post</SelectItem>
                      <SelectItem value="article">Article</SelectItem>
                      <SelectItem value="product-description">Product Description</SelectItem>
                      <SelectItem value="landing-page">Landing Page</SelectItem>
                      <SelectItem value="social-media">Social Media Post</SelectItem>
                      <SelectItem value="email">Email Content</SelectItem>
                      <SelectItem value="press-release">Press Release</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="ai-prompt">AI Prompt</Label>
                  <Textarea
                    id="ai-prompt"
                    placeholder="Describe what content you want the AI to generate..."
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
              <Button 
                onClick={generateAIContent} 
                disabled={loading}
                className="w-full"
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Brain className="w-4 h-4 mr-2" />}
                Generate AI Content
              </Button>
            </CardContent>
          </Card>

          {aiResponse && (
            <Card>
              <CardHeader>
                <CardTitle>AI-Generated Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg max-h-96 overflow-y-auto">
                    <pre className="whitespace-pre-wrap text-sm">{aiResponse}</pre>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Content
                    </Button>
                    <Button size="sm" variant="outline">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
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
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}