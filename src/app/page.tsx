"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AITransparencyModal } from "@/components/ai-transparency-modal"
import { SEOHistoryChart } from "@/components/seo-history-chart"
import { SEOExplanation } from "@/components/seo-explanation"
import { SEOTooltips, generateTooltipData } from "@/components/seo-tooltips"
import { 
  Search, 
  Target, 
  BarChart3, 
  Globe, 
  Zap, 
  Crown, 
  FileText, 
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Info,
  Star,
  DollarSign,
  Users,
  Shield,
  Database,
  Bolt,
  Brain
} from "lucide-react"

export default function Home() {
  const [content, setContent] = useState("")
  const [keyword, setKeyword] = useState("")
  const [analysis, setAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [seoScore, setSeoScore] = useState(0)
  
  // Keyword research state
  const [seedKeyword, setSeedKeyword] = useState("")
  const [keywordResearch, setKeywordResearch] = useState(null)
  const [isResearching, setIsResearching] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("exactMatch")
  
  // Technical SEO audit state
  const [auditUrl, setAuditUrl] = useState("")
  const [technicalAudit, setTechnicalAudit] = useState(null)
  const [isAuditing, setIsAuditing] = useState(false)
  
  // Competitor analysis state
  const [yourWebsiteUrl, setYourWebsiteUrl] = useState("")
  const [competitorUrls, setCompetitorUrls] = useState("")
  const [competitorKeyword, setCompetitorKeyword] = useState("")
  const [competitorAnalysis, setCompetitorAnalysis] = useState(null)
  const [isAnalyzingCompetitors, setIsAnalyzingCompetitors] = useState(false)
  
  // Pricing modal state
  const [showPricing, setShowPricing] = useState(false)
  
  // AI transparency modal state
  const [showAITransparency, setShowAITransparency] = useState(false)

  const analyzeContent = async () => {
    if (!content.trim()) return
    
    setIsAnalyzing(true)
    try {
      const response = await fetch('/api/seo-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-type': 'premium', // Can be made dynamic based on user subscription
        },
        body: JSON.stringify({
          content,
          keyword,
          contentType: 'Blog Post',
          context: {
            userType: 'premium',
            targetAudience: 'General audience',
            businessGoal: 'traffic',
            experienceLevel: 'intermediate'
          }
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Analysis failed')
      }

      const analysisResult = await response.json()
      setAnalysis(analysisResult)
      setSeoScore(analysisResult.seoScore || 0)

      // Save to SEO history
      try {
        const contentId = `content_${Date.now()}` // Generate unique content ID
        await fetch('/api/seo-history', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-user-type': 'premium',
          },
          body: JSON.stringify({
            contentId,
            seoScore: analysisResult.seoScore,
            readability: analysisResult.readability?.score || 0,
            keywordDensity: analysisResult.keywordAnalysis?.density || 0,
            wordCount: content.split(' ').length,
            analysis: analysisResult,
            contentType: 'Blog Post',
            keyword: keyword || ''
          })
        })
      } catch (historyError) {
        console.warn('Failed to save to SEO history:', historyError)
        // Don't fail the main analysis if history saving fails
      }
    } catch (error) {
      console.error('Analysis failed:', error)
      // Fallback to mock data if API fails
      const mockAnalysis = {
        seoScore: 72,
        readability: { score: 78, issues: [], recommendations: [] },
        keywordAnalysis: { density: 2.1, placement: [], opportunities: [] },
        contentStructure: { headings: { h1: 1, h2: 2, h3: 1 }, paragraphs: 8, assessment: 'Good structure' },
        metaElements: { titleLength: 55, descriptionLength: 140, recommendations: [] },
        linking: { internal: 2, external: 1, suggestions: [] },
        recommendations: [
          {
            priority: 'medium',
            category: 'content',
            issue: 'Content optimization needed',
            solution: 'Add your main keyword to the first paragraph',
            whyThisMatters: 'Early keyword placement helps search engines understand content relevance',
            estimatedTime: '10 minutes'
          },
          {
            priority: 'high',
            category: 'technical',
            issue: 'Meta description missing',
            solution: 'Include more subheadings (H2, H3) for better structure',
            whyThisMatters: 'Better structure improves user experience and SEO',
            estimatedTime: '20 minutes'
          }
        ],
        nextSteps: ['Add keywords', 'Improve structure', 'Add internal links'],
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
        }
      }
      setAnalysis(mockAnalysis)
      setSeoScore(mockAnalysis.seoScore)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const researchKeywords = async () => {
    if (!seedKeyword.trim()) return
    
    setIsResearching(true)
    try {
      const response = await fetch('/api/keyword-research', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          seedKeyword,
          location: 'Global',
          language: 'English'
        }),
      })

      if (!response.ok) {
        throw new Error('Keyword research failed')
      }

      const researchResult = await response.json()
      setKeywordResearch(researchResult)
    } catch (error) {
      console.error('Keyword research failed:', error)
      // Fallback data if API fails
      const fallbackData = {
        exactMatch: [
          { keyword: seedKeyword, volume: "Medium", competition: "Medium", intent: "Informational" }
        ],
        phraseMatch: [
          { keyword: `${seedKeyword} guide`, volume: "Medium", competition: "Medium", intent: "Informational" }
        ],
        trends: ["Steady interest"],
        recommendations: ["Start with exact match keywords"]
      }
      setKeywordResearch(fallbackData)
    } finally {
      setIsResearching(false)
    }
  }

  const performTechnicalAudit = async () => {
    if (!auditUrl.trim()) return
    
    setIsAuditing(true)
    try {
      const response = await fetch('/api/technical-seo-audit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: auditUrl
        }),
      })

      if (!response.ok) {
        throw new Error('Technical audit failed')
      }

      const auditResult = await response.json()
      setTechnicalAudit(auditResult)
    } catch (error) {
      console.error('Technical audit failed:', error)
      // Fallback data if API fails
      const fallbackData = {
        overallScore: 68,
        categories: {
          performance: { score: 70, issues: [
            { type: "warning", message: "Performance needs optimization", priority: "Medium" }
          ]},
          mobile: { score: 80, issues: [
            { type: "recommendation", message: "Mobile optimization possible", priority: "Low" }
          ]},
          indexing: { score: 65, issues: [
            { type: "critical", message: "Check indexing setup", priority: "High" }
          ]},
          architecture: { score: 75, issues: [
            { type: "recommendation", message: "Review site structure", priority: "Medium" }
          ]},
          security: { score: 85, issues: [
            { type: "recommendation", message: "Security enhancements available", priority: "Low" }
          ]},
          metadata: { score: 60, issues: [
            { type: "warning", message: "Metadata needs improvement", priority: "Medium" }
          ]}
        },
        recommendations: [
          "Focus on critical issues first",
          "Improve site performance",
          "Enhance metadata optimization"
        ],
        criticalIssues: 1,
        warnings: 2,
        recommendationsCount: 3,
        nextSteps: [
          "Address indexing issues",
          "Optimize performance",
          "Improve metadata"
        ]
      }
      setTechnicalAudit(fallbackData)
    } finally {
      setIsAuditing(false)
    }
  }

  const analyzeCompetitors = async () => {
    if (!yourWebsiteUrl.trim()) return
    
    setIsAnalyzingCompetitors(true)
    try {
      const competitorArray = competitorUrls.split('\n').filter(url => url.trim()).slice(0, 5)
      
      const response = await fetch('/api/competitor-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: yourWebsiteUrl,
          competitorUrls: competitorArray,
          keyword: competitorKeyword
        }),
      })

      if (!response.ok) {
        throw new Error('Competitor analysis failed')
      }

      const analysisResult = await response.json()
      setCompetitorAnalysis(analysisResult)
    } catch (error) {
      console.error('Competitor analysis failed:', error)
      // Fallback data if API fails
      const fallbackData = {
        overallAnalysis: {
          yourScore: 68,
          averageCompetitorScore: 74,
          marketPosition: "Challenger",
          keyOpportunities: ["Improve content quality", "Build backlinks"],
          mainThreats: ["Established competitors", "Strong domain authority"]
        },
        competitors: [
          {
            url: "competitor-example.com",
            score: 76,
            contentQuality: "Good",
            technicalHealth: "Good",
            keywordTargeting: "Good",
            backlinkAuthority: "Medium",
            topKeywords: ["main keyword", "related terms"],
            strengths: ["Good content", "Solid SEO foundation"],
            weaknesses: ["Limited innovation", "Basic design"],
            opportunities: ["Expand content", "Improve UX"]
          }
        ],
        contentGaps: {
          missingTopics: ["In-depth guides", "Industry news"],
          underperformingContent: ["Service pages"],
          opportunityKeywords: ["niche terms"]
        },
        recommendations: {
          immediateActions: ["Fix technical issues", "Improve content"],
          strategicMoves: ["Target long-tail keywords", "Build authority"],
          longTermStrategy: ["Become industry leader", "Expand offerings"]
        },
        benchmarking: {
          contentLength: { yours: 1000, competitors: 1400, recommendation: "Create longer content" },
          backlinkCount: { yours: 30, competitors: 100, recommendation: "Link building campaign" },
          keywordDensity: { yours: 1.0, competitors: 1.5, recommendation: "Better keyword integration" }
        }
      }
      setCompetitorAnalysis(fallbackData)
    } finally {
      setIsAnalyzingCompetitors(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="relative w-8 h-8">
                <img src="/logo.svg" alt="SEO AI Pro" className="w-full h-full object-contain" />
              </div>
              <h1 className="text-2xl font-bold">SEO AI Pro</h1>
              <Badge variant="secondary" className="ml-2">
                <Crown className="w-3 h-3 mr-1" />
                Premium
              </Badge>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Button variant="ghost">Dashboard</Button>
              <Button variant="ghost">Keyword Research</Button>
              <Button variant="ghost">Content Optimizer</Button>
              <Button variant="ghost">Technical SEO</Button>
              <Button variant="ghost">Competitor Analysis</Button>
              <Button variant="ghost" onClick={() => window.location.href = '/dashboard/competitive-intelligence'}>Competitive Intelligence</Button>
            </nav>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={() => setShowPricing(true)}>Upgrade</Button>
              <Button>Sign In</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Quick Stats */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  SEO Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{seoScore}</div>
                  <Progress value={seoScore} className="mb-4" />
                  {analysis?.scoreInfo && (
                    <>
                      <Badge 
                        variant={analysis.scoreInfo.level === 'excellent' ? 'default' : 
                                analysis.scoreInfo.level === 'good' ? 'secondary' : 
                                analysis.scoreInfo.level === 'fair' ? 'outline' : 'destructive'}
                        className="mb-2"
                      >
                        {analysis.scoreInfo.level === 'excellent' ? 'Excellent!' : 
                         analysis.scoreInfo.level === 'good' ? 'Good' : 
                         analysis.scoreInfo.level === 'fair' ? 'Needs Improvement' : 'Poor'}
                      </Badge>
                      <p className="text-sm text-muted-foreground mb-3">
                        {analysis.scoreInfo.description}
                      </p>
                      <div className="text-xs text-muted-foreground">
                        <strong>Next steps:</strong>
                        <ul className="list-disc list-inside mt-1">
                          {analysis.scoreInfo.nextSteps?.slice(0, 2).map((step, index) => (
                            <li key={index}>{step}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}
                  {!analysis?.scoreInfo && (
                    <p className="text-sm text-muted-foreground">
                      {seoScore >= 80 ? "Excellent!" : 
                       seoScore >= 60 ? "Good" : 
                       seoScore >= 40 ? "Needs Improvement" : "Poor"}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" variant="outline">
                  <Search className="w-4 h-4 mr-2" />
                  Keyword Research
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  Content Analysis
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Globe className="w-4 h-4 mr-2" />
                  Site Audit
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Rank Tracking
                </Button>
                <Button className="w-full justify-start" variant="outline" onClick={() => window.location.href = '/dashboard/competitive-intelligence'}>
                  <Brain className="w-4 h-4 mr-2" />
                  Competitive Intelligence
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  AI Features
                </CardTitle>
                <CardDescription>
                  Premium AI-powered tools
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Content Generation</span>
                  <Badge variant="secondary">Pro</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Competitor Analysis</span>
                  <Badge variant="secondary">Pro</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">AI Suggestions</span>
                  <Badge>Active</Badge>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full mt-2"
                  onClick={() => setShowAITransparency(true)}
                >
                  <Brain className="w-4 h-4 mr-2" />
                  How AI Works
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="analyzer" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="analyzer">Content Analyzer</TabsTrigger>
                <TabsTrigger value="keywords">Keywords</TabsTrigger>
                <TabsTrigger value="technical">Technical SEO</TabsTrigger>
                <TabsTrigger value="competitors">Competitors</TabsTrigger>
                <TabsTrigger value="intelligence">Competitive Intelligence</TabsTrigger>
              </TabsList>

              <TabsContent value="analyzer" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Content Analysis</CardTitle>
                    <CardDescription>
                      Analyze your content in real-time with AI-powered SEO suggestions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Target Keyword</label>
                        <Input
                          placeholder="Enter your main keyword..."
                          value={keyword}
                          onChange={(e) => setKeyword(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Content Type</label>
                        <select className="w-full p-2 border rounded-md">
                          <option>Blog Post</option>
                          <option>Product Page</option>
                          <option>Landing Page</option>
                          <option>Article</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Your Content</label>
                      <Textarea
                        placeholder="Paste your content here for real-time SEO analysis..."
                        className="min-h-[200px]"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                      />
                    </div>

                    <Button 
                      onClick={analyzeContent} 
                      disabled={!content.trim() || isAnalyzing}
                      className="w-full"
                    >
                      {isAnalyzing ? "Analyzing..." : "Analyze Content"}
                    </Button>
                  </CardContent>
                </Card>

                {analysis && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Analysis Results</CardTitle>
                      <CardDescription>
                        AI-powered recommendations for your content
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Suggestions */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Info className="w-4 h-4 mr-2" />
                          Suggestions for Improvement
                        </h4>
                        <div className="space-y-2">
                          {analysis.suggestions.map((suggestion, index) => (
                            <Alert key={index}>
                              <AlertCircle className="h-4 w-4" />
                              <AlertDescription>{suggestion}</AlertDescription>
                            </Alert>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      {/* Issues */}
                      <div>
                        <h4 className="font-semibold mb-3">Issues Found</h4>
                        <div className="space-y-2">
                          {analysis.issues.map((issue, index) => (
                            <Alert key={index} variant={issue.type === "warning" ? "destructive" : "default"}>
                              <AlertCircle className="h-4 w-4" />
                              <AlertDescription>{issue.message}</AlertDescription>
                            </Alert>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      {/* Improvements */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          What You're Doing Right
                        </h4>
                        <div className="space-y-2">
                          {analysis.improvements.map((improvement, index) => (
                            <Alert key={index}>
                              <CheckCircle className="h-4 w-4" />
                              <AlertDescription>{improvement}</AlertDescription>
                            </Alert>
                          ))}
                        </div>
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 border rounded-lg">
                          <div className="text-2xl font-bold">{analysis.readability}%</div>
                          <div className="text-sm text-muted-foreground">Readability</div>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                          <div className="text-2xl font-bold">{analysis.keywordDensity}%</div>
                          <div className="text-sm text-muted-foreground">Keyword Density</div>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                          <div className="text-2xl font-bold">{analysis.wordCount}</div>
                          <div className="text-sm text-muted-foreground">Word Count</div>
                        </div>
                      </div>

                      {/* AI Recommendations */}
                      {(analysis.metaDescription || analysis.titleRecommendation) && (
                        <>
                          <Separator />
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {analysis.metaDescription && (
                              <div>
                                <h4 className="font-semibold mb-2">Meta Description</h4>
                                <div className="p-3 bg-muted rounded-md text-sm">
                                  {analysis.metaDescription}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {analysis.metaDescription.length}/160 characters
                                </p>
                              </div>
                            )}
                            {analysis.titleRecommendation && (
                              <div>
                                <h4 className="font-semibold mb-2">Title Recommendation</h4>
                                <div className="p-3 bg-muted rounded-md text-sm">
                                  {analysis.titleRecommendation}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {analysis.titleRecommendation.length}/60 characters
                                </p>
                              </div>
                            )}
                          </div>
                        </>
                      )}

                      {/* Premium Features */}
                      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-blue-900">Premium AI Features</h4>
                          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                            <Crown className="w-3 h-3 mr-1" />
                            Pro
                          </Badge>
                        </div>
                        <p className="text-sm text-blue-700 mb-3">
                          Unlock advanced AI-powered SEO tools with our premium plan
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center text-blue-600">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Competitor analysis
                          </div>
                          <div className="flex items-center text-blue-600">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Content generation
                          </div>
                          <div className="flex items-center text-blue-600">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Advanced keyword research
                          </div>
                          <div className="flex items-center text-blue-600">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Bulk analysis
                          </div>
                        </div>
                        <Button className="mt-3 bg-blue-600 hover:bg-blue-700" onClick={() => setShowPricing(true)}>
                          Upgrade to Pro
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* SEO Explanation Section */}
                {analysis && analysis.explanation && (
                  <SEOExplanation explanation={analysis.explanation} />
                )}

                {/* SEO History Chart */}
                {analysis && (
                  <SEOHistoryChart 
                    contentId={`analysis_${Date.now()}`} 
                    currentScore={analysis.seoScore} 
                  />
                )}

                {/* SEO Tooltips */}
                {analysis && (
                  <SEOTooltips 
                    tooltipData={generateTooltipData(analysis)}
                    onElementClick={(element) => {
                      console.log('Element clicked:', element)
                      // Could add specific handling for each element type
                    }}
                  />
                )}
              </TabsContent>

              <TabsContent value="keywords">
                <Card>
                  <CardHeader>
                    <CardTitle>Keyword Research</CardTitle>
                    <CardDescription>
                      Discover new keyword opportunities with AI-powered research
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <Input
                          placeholder="Enter a seed keyword to research..."
                          value={seedKeyword}
                          onChange={(e) => setSeedKeyword(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && researchKeywords()}
                        />
                      </div>
                      <Button 
                        onClick={researchKeywords} 
                        disabled={!seedKeyword.trim() || isResearching}
                      >
                        {isResearching ? "Researching..." : "Research Keywords"}
                      </Button>
                    </div>

                    {keywordResearch && (
                      <>
                        {/* Trends and Recommendations */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">Search Trends</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-2">
                                {keywordResearch.trends?.map((trend, index) => (
                                  <div key={index} className="flex items-center space-x-2">
                                    <TrendingUp className="w-4 h-4 text-green-500" />
                                    <span className="text-sm">{trend}</span>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>

                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">Recommendations</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-2">
                                {keywordResearch.recommendations?.map((rec, index) => (
                                  <div key={index} className="flex items-start space-x-2">
                                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5" />
                                    <span className="text-sm">{rec}</span>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Keyword Categories */}
                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-2">
                            {Object.keys(keywordResearch).filter(key => 
                              Array.isArray(keywordResearch[key]) && key !== 'trends' && key !== 'recommendations'
                            ).map((category) => (
                              <Button
                                key={category}
                                variant={selectedCategory === category ? "default" : "outline"}
                                size="sm"
                                onClick={() => setSelectedCategory(category)}
                                className="capitalize"
                              >
                                {category.replace(/([A-Z])/g, ' $1').trim()}
                              </Button>
                            ))}
                          </div>

                          {selectedCategory && keywordResearch[selectedCategory] && (
                            <Card>
                              <CardHeader>
                                <CardTitle className="text-lg capitalize">
                                  {selectedCategory.replace(/([A-Z])/g, ' $1').trim()} Keywords
                                </CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3 max-h-96 overflow-y-auto">
                                  {keywordResearch[selectedCategory].map((kw, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                                      <div className="flex-1">
                                        <div className="font-medium">{kw.keyword}</div>
                                        <div className="flex items-center space-x-4 mt-1">
                                          <Badge variant="secondary" className="text-xs">
                                            Volume: {kw.volume}
                                          </Badge>
                                          <Badge 
                                            variant={kw.competition === "Low" ? "default" : 
                                                   kw.competition === "Medium" ? "secondary" : "destructive"}
                                            className="text-xs"
                                          >
                                            Competition: {kw.competition}
                                          </Badge>
                                          <Badge variant="outline" className="text-xs">
                                            {kw.intent}
                                          </Badge>
                                        </div>
                                      </div>
                                      <Button 
                                        variant="ghost" 
                                        size="sm"
                                        onClick={() => setKeyword(kw.keyword)}
                                      >
                                        Use
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          )}
                        </div>

                        {/* Premium Features */}
                        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-green-900">Advanced Keyword Research</h4>
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              <Crown className="w-3 h-3 mr-1" />
                              Pro
                            </Badge>
                          </div>
                          <p className="text-sm text-green-700 mb-3">
                            Unlock advanced keyword research features with our premium plan
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center text-green-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Search volume data
                            </div>
                            <div className="flex items-center text-green-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Competition analysis
                            </div>
                            <div className="flex items-center text-green-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Keyword difficulty scores
                            </div>
                            <div className="flex items-center text-green-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              SERP analysis
                            </div>
                          </div>
                          <Button className="mt-3 bg-green-600 hover:bg-green-700" onClick={() => setShowPricing(true)}>
                            Upgrade to Pro
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="technical">
                <Card>
                  <CardHeader>
                    <CardTitle>Technical SEO Audit</CardTitle>
                    <CardDescription>
                      Analyze your website's technical SEO health with AI-powered insights
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <Input
                          placeholder="Enter website URL to audit (e.g., https://example.com)"
                          value={auditUrl}
                          onChange={(e) => setAuditUrl(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && performTechnicalAudit()}
                        />
                      </div>
                      <Button 
                        onClick={performTechnicalAudit} 
                        disabled={!auditUrl.trim() || isAuditing}
                      >
                        {isAuditing ? "Auditing..." : "Audit Website"}
                      </Button>
                    </div>

                    {technicalAudit && (
                      <>
                        {/* Overall Score */}
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Overall Technical SEO Score</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="text-center">
                              <div className="text-6xl font-bold text-primary mb-4">
                                {technicalAudit.overallScore}
                              </div>
                              <Progress value={technicalAudit.overallScore} className="mb-4" />
                              <div className="grid grid-cols-3 gap-4 text-center">
                                <div>
                                  <div className="text-2xl font-bold text-red-600">
                                    {technicalAudit.criticalIssues}
                                  </div>
                                  <div className="text-sm text-muted-foreground">Critical Issues</div>
                                </div>
                                <div>
                                  <div className="text-2xl font-bold text-yellow-600">
                                    {technicalAudit.warnings}
                                  </div>
                                  <div className="text-sm text-muted-foreground">Warnings</div>
                                </div>
                                <div>
                                  <div className="text-2xl font-bold text-blue-600">
                                    {technicalAudit.recommendationsCount}
                                  </div>
                                  <div className="text-sm text-muted-foreground">Recommendations</div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Category Scores */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {Object.entries(technicalAudit.categories).map(([category, data]) => (
                            <Card key={category}>
                              <CardHeader>
                                <CardTitle className="text-lg capitalize">
                                  {category}
                                </CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="text-center mb-4">
                                  <div className="text-3xl font-bold text-primary">
                                    {data.score}
                                  </div>
                                  <Progress value={data.score} className="mt-2" />
                                </div>
                                <div className="space-y-2 max-h-32 overflow-y-auto">
                                  {data.issues.map((issue, index) => (
                                    <Alert key={index} className={`text-xs ${
                                      issue.type === 'critical' ? 'border-red-200 bg-red-50' :
                                      issue.type === 'warning' ? 'border-yellow-200 bg-yellow-50' :
                                      'border-blue-200 bg-blue-50'
                                    }`}>
                                      <AlertCircle className="h-3 w-3" />
                                      <AlertDescription className="text-xs">
                                        {issue.message}
                                        <Badge variant="outline" className="ml-2 text-xs">
                                          {issue.priority}
                                        </Badge>
                                      </AlertDescription>
                                    </Alert>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>

                        {/* Recommendations */}
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Key Recommendations</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {technicalAudit.recommendations.map((rec, index) => (
                                <div key={index} className="flex items-start space-x-3">
                                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                  <span className="text-sm">{rec}</span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        {/* Next Steps */}
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Immediate Next Steps</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2">
                              {technicalAudit.nextSteps.map((step, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                                    {index + 1}
                                  </div>
                                  <span className="text-sm">{step}</span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        {/* Premium Features */}
                        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-purple-900">Advanced Technical SEO</h4>
                            <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                              <Crown className="w-3 h-3 mr-1" />
                              Pro
                            </Badge>
                          </div>
                          <p className="text-sm text-purple-700 mb-3">
                            Unlock advanced technical SEO features with our premium plan
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center text-purple-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Continuous monitoring
                            </div>
                            <div className="flex items-center text-purple-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Competitor technical analysis
                            </div>
                            <div className="flex items-center text-purple-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Automated reporting
                            </div>
                            <div className="flex items-center text-purple-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Historical data tracking
                            </div>
                          </div>
                          <Button className="mt-3 bg-purple-600 hover:bg-purple-700" onClick={() => setShowPricing(true)}>
                            Upgrade to Pro
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="competitors">
                <Card>
                  <CardHeader>
                    <CardTitle>Competitor Analysis</CardTitle>
                    <CardDescription>
                      Analyze your competitors' SEO strategies and discover opportunities
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Your Website URL</label>
                        <Input
                          placeholder="https://yourwebsite.com"
                          value={yourWebsiteUrl}
                          onChange={(e) => setYourWebsiteUrl(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Target Keyword (Optional)</label>
                        <Input
                          placeholder="Your main target keyword"
                          value={competitorKeyword}
                          onChange={(e) => setCompetitorKeyword(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Competitor URLs (one per line, max 5)</label>
                      <Textarea
                        placeholder="https://competitor1.com&#10;https://competitor2.com&#10;https://competitor3.com"
                        className="min-h-[100px]"
                        value={competitorUrls}
                        onChange={(e) => setCompetitorUrls(e.target.value)}
                      />
                    </div>

                    <Button 
                      onClick={analyzeCompetitors} 
                      disabled={!yourWebsiteUrl.trim() || isAnalyzingCompetitors}
                      className="w-full"
                    >
                      {isAnalyzingCompetitors ? "Analyzing Competitors..." : "Analyze Competitors"}
                    </Button>

                    {competitorAnalysis && (
                      <>
                        {/* Overall Analysis */}
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Market Position Analysis</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-2">
                                  {competitorAnalysis.overallAnalysis.yourScore}
                                </div>
                                <div className="text-sm text-muted-foreground">Your Score</div>
                              </div>
                              <div className="text-center">
                                <div className="text-3xl font-bold text-orange-600 mb-2">
                                  {competitorAnalysis.overallAnalysis.averageCompetitorScore}
                                </div>
                                <div className="text-sm text-muted-foreground">Average Competitor</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-bold text-purple-600 mb-2">
                                  {competitorAnalysis.overallAnalysis.marketPosition}
                                </div>
                                <div className="text-sm text-muted-foreground">Market Position</div>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                              <div>
                                <h4 className="font-semibold mb-2 text-green-700">Key Opportunities</h4>
                                <div className="space-y-1">
                                  {competitorAnalysis.overallAnalysis.keyOpportunities.map((opp, index) => (
                                    <div key={index} className="flex items-center space-x-2 text-sm">
                                      <CheckCircle className="w-4 h-4 text-green-500" />
                                      <span>{opp}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-2 text-red-700">Main Threats</h4>
                                <div className="space-y-1">
                                  {competitorAnalysis.overallAnalysis.mainThreats.map((threat, index) => (
                                    <div key={index} className="flex items-center space-x-2 text-sm">
                                      <AlertCircle className="w-4 h-4 text-red-500" />
                                      <span>{threat}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Competitor Details */}
                        <div className="space-y-4">
                          <h3 className="text-lg font-semibold">Competitor Breakdown</h3>
                          {competitorAnalysis.competitors.map((competitor, index) => (
                            <Card key={index}>
                              <CardHeader>
                                <div className="flex items-center justify-between">
                                  <CardTitle className="text-lg">{competitor.url}</CardTitle>
                                  <div className="text-2xl font-bold text-primary">
                                    {competitor.score}
                                  </div>
                                </div>
                              </CardHeader>
                              <CardContent>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                  <div className="text-center">
                                    <div className="text-sm font-medium">{competitor.contentQuality}</div>
                                    <div className="text-xs text-muted-foreground">Content Quality</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-sm font-medium">{competitor.technicalHealth}</div>
                                    <div className="text-xs text-muted-foreground">Technical Health</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-sm font-medium">{competitor.keywordTargeting}</div>
                                    <div className="text-xs text-muted-foreground">Keyword Targeting</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-sm font-medium">{competitor.backlinkAuthority}</div>
                                    <div className="text-xs text-muted-foreground">Backlink Authority</div>
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  <div>
                                    <h4 className="font-semibold text-sm mb-2 text-green-700">Strengths</h4>
                                    <div className="space-y-1">
                                      {competitor.strengths.map((strength, idx) => (
                                        <div key={idx} className="text-xs flex items-center space-x-1">
                                          <CheckCircle className="w-3 h-3 text-green-500" />
                                          <span>{strength}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-sm mb-2 text-red-700">Weaknesses</h4>
                                    <div className="space-y-1">
                                      {competitor.weaknesses.map((weakness, idx) => (
                                        <div key={idx} className="text-xs flex items-center space-x-1">
                                          <AlertCircle className="w-3 h-3 text-red-500" />
                                          <span>{weakness}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-sm mb-2 text-blue-700">Opportunities</h4>
                                    <div className="space-y-1">
                                      {competitor.opportunities.map((opportunity, idx) => (
                                        <div key={idx} className="text-xs flex items-center space-x-1">
                                          <Target className="w-3 h-3 text-blue-500" />
                                          <span>{opportunity}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>

                        {/* Benchmarking */}
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Benchmarking Comparison</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {Object.entries(competitorAnalysis.benchmarking).map(([metric, data]) => (
                                <div key={metric} className="flex items-center justify-between p-3 border rounded-lg">
                                  <div className="flex-1">
                                    <div className="font-medium capitalize">{metric.replace(/([A-Z])/g, ' $1').trim()}</div>
                                    <div className="text-sm text-muted-foreground">{data.recommendation}</div>
                                  </div>
                                  <div className="flex items-center space-x-4">
                                    <div className="text-center">
                                      <div className="text-lg font-bold text-blue-600">{data.yours}</div>
                                      <div className="text-xs text-muted-foreground">Yours</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="text-lg font-bold text-orange-600">{data.competitors}</div>
                                      <div className="text-xs text-muted-foreground">Competitors</div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        {/* Recommendations */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg text-red-700">Immediate Actions</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-2">
                                {competitorAnalysis.recommendations.immediateActions.map((action, index) => (
                                  <div key={index} className="flex items-start space-x-2">
                                    <div className="w-5 h-5 rounded-full bg-red-100 text-red-700 text-xs flex items-center justify-center mt-0.5">
                                      {index + 1}
                                    </div>
                                    <span className="text-sm">{action}</span>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>

                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg text-yellow-700">Strategic Moves</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-2">
                                {competitorAnalysis.recommendations.strategicMoves.map((move, index) => (
                                  <div key={index} className="flex items-start space-x-2">
                                    <div className="w-5 h-5 rounded-full bg-yellow-100 text-yellow-700 text-xs flex items-center justify-center mt-0.5">
                                      {index + 1}
                                    </div>
                                    <span className="text-sm">{move}</span>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>

                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg text-green-700">Long Term Strategy</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-2">
                                {competitorAnalysis.recommendations.longTermStrategy.map((strategy, index) => (
                                  <div key={index} className="flex items-start space-x-2">
                                    <div className="w-5 h-5 rounded-full bg-green-100 text-green-700 text-xs flex items-center justify-center mt-0.5">
                                      {index + 1}
                                    </div>
                                    <span className="text-sm">{strategy}</span>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Premium Features */}
                        <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-orange-900">Advanced Competitor Intelligence</h4>
                            <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                              <Crown className="w-3 h-3 mr-1" />
                              Pro
                            </Badge>
                          </div>
                          <p className="text-sm text-orange-700 mb-3">
                            Unlock advanced competitor analysis features with our premium plan
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center text-orange-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Real-time rank tracking
                            </div>
                            <div className="flex items-center text-orange-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Competitor backlink analysis
                            </div>
                            <div className="flex items-center text-orange-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Content gap analysis
                            </div>
                            <div className="flex items-center text-orange-600">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Market share insights
                            </div>
                          </div>
                          <Button className="mt-3 bg-orange-600 hover:bg-orange-700" onClick={() => setShowPricing(true)}>
                            Upgrade to Pro
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Competitive Intelligence Tab */}
              <TabsContent value="intelligence" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="w-5 h-5 mr-2" />
                      Competitive Intelligence & Automation
                    </CardTitle>
                    <CardDescription>
                      Advanced SERP analysis, keyword clustering, gap analysis, and semantic enrichment
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-semibold mb-2 flex items-center">
                          <Search className="w-4 h-4 mr-2" />
                          SERP Analysis
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Analyze top-ranking competitors and identify opportunities to outrank them
                        </p>
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Real-time competitor data
                          </div>
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Historical trend analysis
                          </div>
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Content feature comparison
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-semibold mb-2 flex items-center">
                          <Target className="w-4 h-4 mr-2" />
                          Keyword Clustering
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Group keywords by semantic similarity and search intent
                        </p>
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Semantic grouping
                          </div>
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Intent analysis
                          </div>
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Automated suggestions
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-semibold mb-2 flex items-center">
                          <Target className="w-4 h-4 mr-2" />
                          Gap Analysis
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Identify what your content misses compared to top-ranking pages
                        </p>
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Content gap identification
                          </div>
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Priority-based recommendations
                          </div>
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            ROI analysis
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-semibold mb-2 flex items-center">
                          <Brain className="w-4 h-4 mr-2" />
                          Semantic Enrichment
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Enhance content with LSI keywords, NLP entities, and topic modeling
                        </p>
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            LSI keyword extraction
                          </div>
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Entity recognition
                          </div>
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Topic modeling
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <Button 
                        size="lg" 
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        onClick={() => window.location.href = '/dashboard/competitive-intelligence'}
                      >
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Open Competitive Intelligence Dashboard
                      </Button>
                      <p className="text-sm text-muted-foreground mt-2">
                        Access the full competitive intelligence dashboard with advanced analytics
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      {/* Pricing Modal */}
      <PricingModal open={showPricing} onOpenChange={setShowPricing} />
      
      {/* AI Transparency Modal */}
      <AITransparencyModal open={showAITransparency} onOpenChange={setShowAITransparency} />
    </div>
  )
}

// Pricing Modal Component
function PricingModal({ open, onOpenChange }) {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for getting started with basic SEO analysis",
      icon: Star,
      features: [
        "Basic content analysis",
        "Simple keyword suggestions",
        "Limited technical SEO checks",
        "1 competitor analysis",
        "5 analyses per month",
        "Community support"
      ],
      limitations: [
        "No AI-powered insights",
        "Limited keyword research",
        "No competitor intelligence",
        "Basic reporting only"
      ],
      cta: "Current Plan",
      popular: false
    },
    {
      name: "Pro",
      price: "$29",
      description: "Advanced SEO tools for growing businesses",
      icon: Zap,
      features: [
        "AI-powered content analysis",
        "Advanced keyword research",
        "Comprehensive technical SEO audits",
        "Unlimited competitor analysis",
        "Content generation assistance",
        "Priority support",
        "Custom reports",
        "API access",
        "Team collaboration"
      ],
      limitations: [],
      cta: "Upgrade to Pro",
      popular: true
    },
    {
      name: "Enterprise",
      price: "$99",
      description: "Complete SEO solution for agencies and large teams",
      icon: Crown,
      features: [
        "Everything in Pro",
        "Unlimited analyses",
        "White-label reporting",
        "Dedicated account manager",
        "Advanced competitor intelligence",
        "Custom integrations",
        "SLA guarantee",
        "Training sessions",
        "Phone support"
      ],
      limitations: [],
      cta: "Contact Sales",
      popular: false
    }
  ]

  const featureComparison = [
    {
      feature: "AI-Powered Analysis",
      free: "Basic",
      pro: "Advanced",
      enterprise: "Premium"
    },
    {
      feature: "Keyword Research",
      free: "10/month",
      pro: "Unlimited",
      enterprise: "Unlimited"
    },
    {
      feature: "Technical SEO Audit",
      free: "Basic",
      pro: "Comprehensive",
      enterprise: "Advanced"
    },
    {
      feature: "Competitor Analysis",
      free: "1 competitor",
      pro: "Unlimited",
      enterprise: "Advanced"
    },
    {
      feature: "Content Generation",
      free: "❌",
      pro: "✅",
      enterprise: "✅"
    },
    {
      feature: "API Access",
      free: "❌",
      pro: "✅",
      enterprise: "✅"
    },
    {
      feature: "Support",
      free: "Community",
      pro: "Priority",
      enterprise: "Dedicated"
    },
    {
      feature: "White-Label",
      free: "❌",
      pro: "❌",
      enterprise: "✅"
    }
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Choose Your Plan</DialogTitle>
          <DialogDescription className="text-center text-base">
            Unlock powerful SEO features with our flexible pricing plans
          </DialogDescription>
        </DialogHeader>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'border-2 border-blue-500 shadow-lg' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-500 text-white">Most Popular</Badge>
                </div>
              )}
              <CardHeader className="text-center">
                <div className="flex justify-center mb-2">
                  <plan.icon className={`w-8 h-8 ${plan.popular ? 'text-blue-500' : 'text-gray-500'}`} />
                </div>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="text-3xl font-bold">{plan.price}<span className="text-sm font-normal text-muted-foreground">/month</span></div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Features:</h4>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                {plan.limitations.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Limitations:</h4>
                    {plan.limitations.map((limitation, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <AlertCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                        <span>{limitation}</span>
                      </div>
                    ))}
                  </div>
                )}

                <Button 
                  className={`w-full ${plan.popular ? 'bg-blue-500 hover:bg-blue-600' : ''}`}
                  variant={plan.name === "Free" ? "outline" : "default"}
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4 text-center">Feature Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left">Feature</th>
                  <th className="border border-gray-300 px-4 py-2 text-center">Free</th>
                  <th className="border border-gray-300 px-4 py-2 text-center">Pro</th>
                  <th className="border border-gray-300 px-4 py-2 text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {featureComparison.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="border border-gray-300 px-4 py-2 font-medium">{row.feature}</td>
                    <td className="border border-gray-300 px-4 py-2 text-center">{row.free}</td>
                    <td className="border border-gray-300 px-4 py-2 text-center font-semibold text-blue-600">{row.pro}</td>
                    <td className="border border-gray-300 px-4 py-2 text-center font-semibold text-purple-600">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-8 space-y-4">
          <h3 className="text-xl font-semibold text-center">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">Can I change plans anytime?</h4>
              <p className="text-sm text-muted-foreground">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">Do you offer refunds?</h4>
              <p className="text-sm text-muted-foreground">We offer a 30-day money-back guarantee for all paid plans if you're not satisfied.</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">Is there a free trial?</h4>
              <p className="text-sm text-muted-foreground">Yes, all paid plans come with a 14-day free trial with full access to features.</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">Can I cancel anytime?</h4>
              <p className="text-sm text-muted-foreground">Absolutely! There are no long-term contracts. You can cancel your subscription anytime.</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}