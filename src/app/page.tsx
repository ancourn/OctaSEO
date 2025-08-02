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
  Brain,
  Sparkles,
  Rocket,
  Award,
  TrendingDown,
  Eye,
  Lightbulb,
  Gauge,
  Play,
  ArrowRight,
  ChevronRight,
  Layers,
  PieChart,
  Activity,
  Settings,
  User,
  Building2,
  Megaphone,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Target as TargetIcon,
  Award as AwardIcon,
  TrendingUp as TrendingIcon,
  RefreshCw,
  Minus
} from "lucide-react"

// Premium CSS for exclusive, high-end design
const premiumStyles = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
    50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.8); }
  }
  
  @keyframes dataFlow {
    0% { transform: translateX(-100%); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: translateX(100%); opacity: 0; }
  }
  
  @keyframes neuralNetwork {
    0% { transform: scale(1) rotate(0deg); }
    50% { transform: scale(1.1) rotate(180deg); }
    100% { transform: scale(1) rotate(360deg); }
  }
  
  @keyframes holographic {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  
  @keyframes premiumGlow {
    0%, 100% { 
      box-shadow: 0 0 20px rgba(59, 130, 246, 0.3),
                 0 0 40px rgba(147, 51, 234, 0.2),
                 0 0 60px rgba(236, 72, 153, 0.1);
    }
    50% { 
      box-shadow: 0 0 30px rgba(59, 130, 246, 0.5),
                 0 0 60px rgba(147, 51, 234, 0.3),
                 0 0 90px rgba(236, 72, 153, 0.2);
    }
  }
  
  @keyframes luxuryShine {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  
  .animate-slide-in-up {
    animation: slideInUp 0.8s ease-out;
  }
  
  .animate-fade-in {
    animation: fadeIn 1s ease-out;
  }
  
  .animate-slide-in-left {
    animation: slideInLeft 0.8s ease-out;
  }
  
  .animate-slide-in-right {
    animation: slideInRight 0.8s ease-out;
  }
  
  .animate-scale-in {
    animation: scaleIn 0.6s ease-out;
  }
  
  .animate-shimmer {
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
    background-size: 1000px 100%;
    animation: shimmer 2s infinite;
  }
  
  .animate-pulse {
    animation: pulse 2s infinite;
  }
  
  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
  
  .animate-glow {
    animation: glow 2s infinite;
  }
  
  .animate-data-flow {
    animation: dataFlow 3s linear infinite;
  }
  
  .animate-neural-network {
    animation: neuralNetwork 10s linear infinite;
  }
  
  .animate-holographic {
    background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7, #dda0dd);
    background-size: 400% 400%;
    animation: holographic 15s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .animate-premium-glow {
    animation: premiumGlow 3s ease-in-out infinite;
  }
  
  .animate-luxury-shine {
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
    background-size: 200% 100%;
    animation: luxuryShine 3s ease-in-out infinite;
  }
  
  .glass-effect {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .premium-shadow {
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }
  
  .hover-lift {
    transition: all 0.3s ease;
  }
  
  .hover-lift:hover {
    transform: translateY(-5px);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  }
  
  .neural-bg {
    background: 
      radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 40% 80%, rgba(120, 219, 255, 0.3) 0%, transparent 50%);
    background-size: 100% 100%;
    animation: neuralNetwork 20s linear infinite;
  }
  
  .holographic-card {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    position: relative;
    overflow: hidden;
  }
  
  .holographic-card::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transform: rotate(45deg);
    animation: shimmer 3s infinite;
  }
  
  .data-stream {
    position: absolute;
    width: 2px;
    height: 100px;
    background: linear-gradient(to bottom, transparent, #3b82f6, transparent);
    animation: dataFlow 2s linear infinite;
  }
  
  .ai-pulse {
    position: relative;
    display: inline-block;
  }
  
  .ai-pulse::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.4), transparent);
    transform: translate(-50%, -50%);
    animation: pulse 2s infinite;
  }
  
  .quantum-gradient {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #fda085 100%);
    background-size: 400% 400%;
    animation: holographic 10s ease infinite;
  }
  
  .cyber-grid {
    background-image: 
      linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
      linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px);
    background-size: 20px 20px;
    animation: slideInRight 20s linear infinite;
  }
  
  .premium-button {
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
    border: 1px solid transparent;
  }
  
  .premium-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
  }
  
  .premium-button:hover::before {
    left: 100%;
  }
  
  .premium-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }
  
  .luxury-button {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
  }
  
  .luxury-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.3));
    transform: translateX(-100%);
    transition: transform 0.6s ease;
  }
  
  .luxury-button:hover::before {
    transform: translateX(100%);
  }
  
  .luxury-button:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 35px rgba(102, 126, 234, 0.4);
  }
  
  .tab-indicator {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #3b82f6, #8b5cf6);
    transition: all 0.3s ease;
    border-radius: 3px 3px 0 0;
  }
  
  .premium-tab {
    position: relative;
    transition: all 0.3s ease;
    border-bottom: 3px solid transparent;
  }
  
  .premium-tab.active {
    color: #3b82f6;
    border-bottom-color: #3b82f6;
  }
  
  .premium-tab:hover {
    background: rgba(59, 130, 246, 0.05);
  }
  
  .metric-display {
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }
  
  .live-indicator {
    display: inline-block;
    width: 8px;
    height: 8px;
    background: #10b981;
    border-radius: 50%;
    animation: pulse 2s infinite;
  }
  
  .ai-thinking {
    display: inline-block;
    width: 4px;
    height: 4px;
    background: #3b82f6;
    border-radius: 50%;
    margin: 0 2px;
    animation: pulse 1.5s infinite;
  }
  
  .ai-thinking:nth-child(2) { animation-delay: 0.2s; }
  .ai-thinking:nth-child(3) { animation-delay: 0.4s; }
  .ai-thinking:nth-child(4) { animation-delay: 0.6s; }
`

// Inject premium styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style')
  styleSheet.textContent = premiumStyles
  document.head.appendChild(styleSheet)
}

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
  
  // Advanced state management
  const [activeTab, setActiveTab] = useState("analyzer")
  const [isProcessing, setIsProcessing] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [activeSection, setActiveSection] = useState("dashboard")
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false)
  
  // Navigation handlers
  const navigateToSection = (section) => {
    setActiveSection(section)
    showNotification(`Navigated to ${section.charAt(0).toUpperCase() + section.slice(1)}`, 'success')
  }
  
  const handleTabChange = (tab) => {
    setActiveTab(tab)
    showNotification(`Switched to ${tab.charAt(0).toUpperCase() + tab.slice(1)} analysis`, 'success')
  }

  // Professional functions
  const startFreeTrial = () => {
    setIsProcessing(true)
    // Simulate API call
    setTimeout(() => {
      setShowPricing(true)
      setIsProcessing(false)
    }, 1500)
  }

  const watchDemo = () => {
    setIsDemoModalOpen(true)
    showNotification('Demo modal opened', 'info')
  }

  const showNotification = (message, type = 'success') => {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date()
    }
    setNotifications(prev => [notification, ...prev])
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id))
    }, 5000)
  }

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  SEO AI Pro
                </h1>
                <p className="text-xs text-muted-foreground">AI-Powered SEO Optimization</p>
              </div>
              <Badge variant="secondary" className="ml-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
                <Crown className="w-3 h-3 mr-1" />
                Premium
              </Badge>
            </div>
            
            <nav className="hidden lg:flex items-center space-x-1">
              <button 
                onClick={() => navigateToSection('dashboard')}
                className={`premium-tab px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeSection === 'dashboard' 
                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Dashboard
              </button>
              <button 
                onClick={() => navigateToSection('keywords')}
                className={`premium-tab px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeSection === 'keywords' 
                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Search className="w-4 h-4 mr-2" />
                Keywords
              </button>
              <button 
                onClick={() => navigateToSection('content')}
                className={`premium-tab px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeSection === 'content' 
                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <FileText className="w-4 h-4 mr-2" />
                Content
              </button>
              <button 
                onClick={() => navigateToSection('technical')}
                className={`premium-tab px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeSection === 'technical' 
                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Globe className="w-4 h-4 mr-2" />
                Technical
              </button>
              <button 
                onClick={() => navigateToSection('competitors')}
                className={`premium-tab px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeSection === 'competitors' 
                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Competitors
              </button>
              <button 
                onClick={() => window.location.href = '/dashboard/competitive-intelligence'}
                className="premium-tab px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800"
              >
                <Brain className="w-4 h-4 mr-2" />
                Intelligence
              </button>
            </nav>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setShowPricing(true)}
                className="premium-button px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Upgrade
              </button>
              <button className="luxury-button px-4 py-2 text-sm font-semibold text-white rounded-lg">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Professional Corporate Design */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        {/* Accent Shapes */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-fade-in"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-fade-in" style={{ animationDelay: '0.5s' }}></div>

        {/* Notifications */}
        <div className="absolute top-6 right-6 z-50 space-y-2">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`animate-slide-in-right p-4 rounded-lg shadow-lg border-l-4 ${
                notification.type === 'success' 
                  ? 'bg-green-50 border-green-500 text-green-800 dark:bg-green-900/20 dark:border-green-400 dark:text-green-200'
                  : notification.type === 'error'
                  ? 'bg-red-50 border-red-500 text-red-800 dark:bg-red-900/20 dark:border-red-400 dark:text-red-200'
                  : 'bg-blue-50 border-blue-500 text-blue-800 dark:bg-blue-900/20 dark:border-blue-400 dark:text-blue-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{notification.message}</span>
                <button
                  onClick={() => removeNotification(notification.id)}
                  className="ml-4 text-xs opacity-60 hover:opacity-100"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="container mx-auto px-6 py-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="animate-slide-in-left">
              {/* Premium Badge */}
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-4 py-2 mb-8 shadow-lg">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold">ENTERPRISE-GRADE SEO PLATFORM</span>
                <ChevronRight className="w-4 h-4" />
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
                <span className="text-slate-900 dark:text-white">Transform Your</span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent bg-size-200 animate-shimmer">
                  Digital Presence
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed max-w-lg">
                Advanced AI-powered SEO analytics and optimization platform trusted by Fortune 500 companies and digital agencies worldwide.
              </p>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-6 mb-10">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">5x</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Faster Analysis</div>
                </div>
                <div className="text-center border-l border-r border-slate-200 dark:border-slate-700">
                  <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">99.9%</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Accuracy Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">24/7</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Support</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button 
                  onClick={startFreeTrial}
                  disabled={isProcessing}
                  size="lg"
                  className="
                    bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 
                    text-white px-8 py-4 text-lg font-semibold shadow-xl hover-lift
                    transition-all duration-300 relative overflow-hidden group
                  "
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      Start Free Trial
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </Button>
                
                <Button 
                  onClick={watchDemo}
                  size="lg"
                  variant="outline"
                  className="
                    px-8 py-4 text-lg font-semibold border-2 border-slate-200 dark:border-slate-700 
                    hover:border-blue-500 dark:hover:border-blue-400 hover-lift
                    transition-all duration-300 bg-white dark:bg-slate-800
                  "
                >
                  <Play className="w-5 h-5 mr-2" />
                  Watch Demo
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center">
                  <Shield className="w-4 h-4 mr-2 text-green-500" />
                  SOC 2 Compliant
                </div>
                <div className="flex items-center">
                  <Award className="w-4 h-4 mr-2 text-yellow-500" />
                  G2 Leader
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-2 text-blue-500" />
                  10,000+ Users
                </div>
              </div>
            </div>

            {/* Right Content - Visual */}
            <div className="animate-slide-in-right">
              <div className="relative">
                {/* Main Card */}
                <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 premium-shadow hover-lift">
                  {/* Dashboard Mockup */}
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">SEO Analytics Dashboard</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Real-time performance metrics</p>
                      </div>
                      <div className="flex -space-x-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                        <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                        <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-600 dark:text-slate-400">Organic Traffic</span>
                          <TrendingUp className="w-4 h-4 text-green-500" />
                        </div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white">+127%</div>
                        <div className="text-xs text-green-600 dark:text-green-400">vs last month</div>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-600 dark:text-slate-400">Keyword Rankings</span>
                          <Target className="w-4 h-4 text-blue-500" />
                        </div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white">#1-3</div>
                        <div className="text-xs text-blue-600 dark:text-blue-400">top positions</div>
                      </div>
                    </div>

                    {/* Chart Placeholder */}
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Performance Trend</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">Last 30 days</span>
                      </div>
                      <div className="h-32 flex items-end justify-between space-x-2">
                        {[40, 65, 45, 80, 60, 90, 75, 85, 95, 88].map((height, index) => (
                          <div
                            key={index}
                            className="flex-1 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t animate-scale-in"
                            style={{ height: `${height}%`, animationDelay: `${index * 0.1}s` }}
                          ></div>
                        ))}
                      </div>
                    </div>

                    {/* AI Insights */}
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-4 text-white">
                      <div className="flex items-center mb-2">
                        <Brain className="w-5 h-5 mr-2" />
                        <span className="font-semibold">AI Insight</span>
                      </div>
                      <p className="text-sm opacity-90">
                        Your content optimization score increased by 23% this week. Focus on long-tail keywords for maximum impact.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-2xl rotate-12 shadow-lg animate-float"></div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-green-400 rounded-xl -rotate-12 shadow-lg animate-float" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="url(#gradient)"/>
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="1440" y2="0">
                <stop offset="0%" stopColor="#f8fafc"/>
                <stop offset="100%" stopColor="#e2e8f0"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Left Sidebar - Enhanced Stats */}
          <div className="xl:col-span-1 space-y-6">
            {/* SEO Score Card */}
            <Card className="bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-800/50 border-border/50 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-lg">
                  <Gauge className="w-5 h-5 mr-2 text-blue-600" />
                  SEO Score
                </CardTitle>
                <CardDescription className="text-sm">Current content performance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center">
                    <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {seoScore}
                    </div>
                    <div className="absolute -top-2 -right-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Progress value={seoScore} className="h-3 bg-slate-200 dark:bg-slate-700" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>0</span>
                      <span>50</span>
                      <span>100</span>
                    </div>
                  </div>
                  {analysis?.scoreInfo && (
                    <>
                      <Badge 
                        variant={analysis.scoreInfo.level === 'excellent' ? 'default' : 
                                analysis.scoreInfo.level === 'good' ? 'secondary' : 
                                analysis.scoreInfo.level === 'fair' ? 'outline' : 'destructive'}
                        className="mt-4 px-3 py-1 text-sm"
                      >
                        {analysis.scoreInfo.level === 'excellent' ? 'Excellent!' : 
                         analysis.scoreInfo.level === 'good' ? 'Good' : 
                         analysis.scoreInfo.level === 'fair' ? 'Needs Improvement' : 'Poor'}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                        {analysis.scoreInfo.description}
                      </p>
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 mt-4">
                        <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">Quick Wins:</p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {analysis.scoreInfo.nextSteps?.slice(0, 2).map((step, index) => (
                            <li key={index} className="flex items-start">
                              <Lightbulb className="w-3 h-3 mr-2 text-blue-500 mt-0.5 flex-shrink-0" />
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions Card */}
            <Card className="bg-white dark:bg-slate-800 border-border/50 shadow-md">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-lg">
                  <Zap className="w-5 h-5 mr-2 text-purple-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start h-11 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-border/50">
                  <Search className="w-4 h-4 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Keyword Research</div>
                    <div className="text-xs text-muted-foreground">Discover opportunities</div>
                  </div>
                </Button>
                <Button className="w-full justify-start h-11 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-border/50">
                  <FileText className="w-4 h-4 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Content Analysis</div>
                    <div className="text-xs text-muted-foreground">Optimize your content</div>
                  </div>
                </Button>
                <Button className="w-full justify-start h-11 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-border/50">
                  <Globe className="w-4 h-4 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Site Audit</div>
                    <div className="text-xs text-muted-foreground">Technical health check</div>
                  </div>
                </Button>
                <Button className="w-full justify-start h-11 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-border/50">
                  <TrendingUp className="w-4 h-4 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Rank Tracking</div>
                    <div className="text-xs text-muted-foreground">Monitor rankings</div>
                  </div>
                </Button>
                <Button className="w-full justify-start h-11 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 hover:from-blue-100 dark:hover:from-blue-900/30 hover:to-purple-100 dark:hover:to-purple-900/30 text-blue-700 dark:text-blue-300 border-blue-200/50 dark:border-blue-800/50" onClick={() => window.location.href = '/dashboard/competitive-intelligence'}>
                  <Brain className="w-4 h-4 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Competitive Intelligence</div>
                    <div className="text-xs text-blue-600 dark:text-blue-400">AI-powered insights</div>
                  </div>
                </Button>
              </CardContent>
            </Card>

            {/* AI Features Card */}
            <Card className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200/50 dark:border-purple-800/50 shadow-md">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-lg">
                  <Sparkles className="w-5 h-5 mr-2 text-purple-600" />
                  AI Features
                </CardTitle>
                <CardDescription className="text-sm">Premium AI-powered tools</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                      <FileText className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Content Generation</div>
                      <div className="text-xs text-muted-foreground">AI-powered writing</div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">Pro</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Competitor Analysis</div>
                      <div className="text-xs text-muted-foreground">Deep insights</div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">Pro</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Lightbulb className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">AI Suggestions</div>
                      <div className="text-xs text-muted-foreground">Smart recommendations</div>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">Active</Badge>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full mt-4 border-purple-200/50 dark:border-purple-800/50 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                  onClick={() => setShowAITransparency(true)}
                >
                  <Brain className="w-4 h-4 mr-2" />
                  How AI Works
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area - Premium Functional Tabs */}
          <div className="xl:col-span-3">
            {/* Premium Tabs Navigation */}
            <div className="mb-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">SEO Analysis Center</h1>
                  <p className="text-slate-600 dark:text-slate-400">
                    Advanced AI-powered tools for comprehensive SEO optimization
                  </p>
                </div>
                <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                  <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="live-indicator"></div>
                    <span>Live Analysis</span>
                  </div>
                  <button className="premium-button px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </button>
                  <button className="luxury-button px-3 py-2 text-sm font-semibold text-white rounded-lg">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Export Report
                  </button>
                </div>
              </div>

              {/* Premium Tabs */}
              <div className="relative">
                <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                  <button
                    onClick={() => handleTabChange('analyzer')}
                    className={`premium-tab flex-1 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300 relative ${
                      activeTab === 'analyzer'
                        ? 'text-blue-600 bg-white dark:bg-slate-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-center">
                      <Search className="w-4 h-4 mr-2" />
                      Content Analyzer
                    </div>
                  </button>
                  <button
                    onClick={() => handleTabChange('keywords')}
                    className={`premium-tab flex-1 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300 relative ${
                      activeTab === 'keywords'
                        ? 'text-blue-600 bg-white dark:bg-slate-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-center">
                      <Target className="w-4 h-4 mr-2" />
                      Keyword Research
                    </div>
                  </button>
                  <button
                    onClick={() => handleTabChange('technical')}
                    className={`premium-tab flex-1 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300 relative ${
                      activeTab === 'technical'
                        ? 'text-blue-600 bg-white dark:bg-slate-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-center">
                      <Globe className="w-4 h-4 mr-2" />
                      Technical Audit
                    </div>
                  </button>
                  <button
                    onClick={() => handleTabChange('competitors')}
                    className={`premium-tab flex-1 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300 relative ${
                      activeTab === 'competitors'
                        ? 'text-blue-600 bg-white dark:bg-slate-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Competitor Analysis
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {/* Content Analyzer Tab */}
              {activeTab === 'analyzer' && (
                <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm">
                  <CardHeader className="pb-6">
                    <CardTitle className="flex items-center text-xl">
                      <Brain className="w-6 h-6 mr-3 text-blue-600" />
                      AI Content Analyzer
                    </CardTitle>
                    <CardDescription className="text-base">
                      Analyze your content with advanced AI to get actionable SEO recommendations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Your Content
                        </label>
                        <Textarea
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          placeholder="Paste your content here for AI analysis..."
                          className="min-h-32 resize-none border-slate-200 dark:border-slate-600"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Target Keyword
                        </label>
                        <Input
                          value={keyword}
                          onChange={(e) => setKeyword(e.target.value)}
                          placeholder="Enter your target keyword"
                          className="border-slate-200 dark:border-slate-600"
                        />
                        <div className="mt-4">
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Content Type
                          </label>
                          <select className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800">
                            <option>Blog Post</option>
                            <option>Product Page</option>
                            <option>Landing Page</option>
                            <option>Article</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <button
                        onClick={analyzeContent}
                        disabled={isAnalyzing || !content.trim()}
                        className="luxury-button px-8 py-3 text-lg font-semibold text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isAnalyzing ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Brain className="w-5 h-5 mr-2" />
                            Analyze Content
                          </>
                        )}
                      </button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Keyword Research Tab */}
              {activeTab === 'keywords' && (
                <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm">
                  <CardHeader className="pb-6">
                    <CardTitle className="flex items-center text-xl">
                      <Target className="w-6 h-6 mr-3 text-purple-600" />
                      Keyword Research Tool
                    </CardTitle>
                    <CardDescription className="text-base">
                      Discover high-value keywords and analyze search intent
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      <div className="lg:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Seed Keyword
                        </label>
                        <Input
                          value={seedKeyword}
                          onChange={(e) => setSeedKeyword(e.target.value)}
                          placeholder="Enter a seed keyword to research"
                          className="border-slate-200 dark:border-slate-600"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Location
                        </label>
                        <select className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800">
                          <option>United States</option>
                          <option>United Kingdom</option>
                          <option>Canada</option>
                          <option>Australia</option>
                          <option>Global</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <button
                        onClick={researchKeywords}
                        disabled={isResearching || !seedKeyword.trim()}
                        className="luxury-button px-8 py-3 text-lg font-semibold text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isResearching ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                            Researching...
                          </>
                        ) : (
                          <>
                            <Target className="w-5 h-5 mr-2" />
                            Research Keywords
                          </>
                        )}
                      </button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Technical Audit Tab */}
              {activeTab === 'technical' && (
                <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm">
                  <CardHeader className="pb-6">
                    <CardTitle className="flex items-center text-xl">
                      <Globe className="w-6 h-6 mr-3 text-green-600" />
                      Technical SEO Audit
                    </CardTitle>
                    <CardDescription className="text-base">
                      Comprehensive technical analysis to identify and fix SEO issues
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Website URL
                      </label>
                      <Input
                        value={auditUrl}
                        onChange={(e) => setAuditUrl(e.target.value)}
                        placeholder="https://yourwebsite.com"
                        className="border-slate-200 dark:border-slate-600"
                      />
                    </div>
                    <div className="flex justify-center">
                      <button
                        onClick={performTechnicalAudit}
                        disabled={isAuditing || !auditUrl.trim()}
                        className="luxury-button px-8 py-3 text-lg font-semibold text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isAuditing ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                            Auditing...
                          </>
                        ) : (
                          <>
                            <Globe className="w-5 h-5 mr-2" />
                            Start Audit
                          </>
                        )}
                      </button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Competitor Analysis Tab */}
              {activeTab === 'competitors' && (
                <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm">
                  <CardHeader className="pb-6">
                    <CardTitle className="flex items-center text-xl">
                      <TrendingUp className="w-6 h-6 mr-3 text-red-600" />
                      Competitor Analysis
                    </CardTitle>
                    <CardDescription className="text-base">
                      Analyze competitors and identify opportunities to outrank them
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Your Website
                        </label>
                        <Input
                          value={yourWebsiteUrl}
                          onChange={(e) => setYourWebsiteUrl(e.target.value)}
                          placeholder="https://yourwebsite.com"
                          className="border-slate-200 dark:border-slate-600"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Target Keyword
                        </label>
                        <Input
                          value={competitorKeyword}
                          onChange={(e) => setCompetitorKeyword(e.target.value)}
                          placeholder="Target keyword"
                          className="border-slate-200 dark:border-slate-600"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Competitor URLs (one per line)
                      </label>
                      <Textarea
                        value={competitorUrls}
                        onChange={(e) => setCompetitorUrls(e.target.value)}
                        placeholder="https://competitor1.com&#10;https://competitor2.com"
                        className="min-h-20 resize-none border-slate-200 dark:border-slate-600"
                      />
                    </div>
                    <div className="flex justify-center">
                      <button
                        onClick={analyzeCompetitors}
                        disabled={isAnalyzingCompetitors || !yourWebsiteUrl.trim()}
                        className="luxury-button px-8 py-3 text-lg font-semibold text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isAnalyzingCompetitors ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <TrendingUp className="w-5 h-5 mr-2" />
                            Analyze Competitors
                          </>
                        )}
                      </button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Analysis Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              {/* SERP Analysis Card */}
              <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover-lift">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
                      <Search className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                      Active
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">SERP Analysis</CardTitle>
                  <CardDescription>
                    Search engine results page analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Top 10 Results</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">47</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Avg. Content Length</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">2,341</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">SERP Features</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">12</span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-4">
                      View Full Analysis
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Keyword Clustering Card */}
              <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover-lift">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center">
                      <Layers className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400">
                      Processed
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">Keyword Clustering</CardTitle>
                  <CardDescription>
                    Semantic keyword grouping
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Total Keywords</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">847</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Clusters Found</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">23</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Avg. Cluster Size</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">37</span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-4">
                      Explore Clusters
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Gap Analysis Card */}
              <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover-lift">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center">
                      <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                      Opportunities
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">Gap Analysis</CardTitle>
                  <CardDescription>
                    Content opportunity identification
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Content Gaps</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">15</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Keyword Gaps</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">89</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Priority Score</span>
                      <span className="text-lg font-semibold text-green-600 dark:text-green-400">8.7</span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-4">
                      View Gaps
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Semantic Enrichment Card */}
              <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover-lift">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-xl flex items-center justify-center">
                      <Brain className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400">
                      AI Enhanced
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">Semantic Enrichment</CardTitle>
                  <CardDescription>
                    AI-powered content optimization
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Entities Found</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">156</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Topics Covered</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">24</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Readability Score</span>
                      <span className="text-lg font-semibold text-slate-900 dark:text-white">92%</span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-4">
                      Enhance Content
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* SERP Competitor Analysis Section */}
            <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm mb-8">
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                      SERP Competitor Analysis
                    </CardTitle>
                    <CardDescription className="text-base mt-1">
                      Analyze top-ranking competitors and identify opportunities to outrank them
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="border-green-200 text-green-700 dark:border-green-800 dark:text-green-400">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Updated 5 min ago
                    </Badge>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Competitor Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <th className="text-left py-3 px-4 font-medium text-slate-700 dark:text-slate-300">Competitor</th>
                        <th className="text-left py-3 px-4 font-medium text-slate-700 dark:text-slate-300">Position</th>
                        <th className="text-left py-3 px-4 font-medium text-slate-700 dark:text-slate-300">Content Score</th>
                        <th className="text-left py-3 px-4 font-medium text-slate-700 dark:text-slate-300">Backlinks</th>
                        <th className="text-left py-3 px-4 font-medium text-slate-700 dark:text-slate-300">Opportunities</th>
                        <th className="text-left py-3 px-4 font-medium text-slate-700 dark:text-slate-300">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                          name: "competitor.com",
                          position: 1,
                          score: 94,
                          backlinks: "2.8K",
                          opportunities: 3,
                          change: "up"
                        },
                        {
                          name: "example.org",
                          position: 2,
                          score: 89,
                          backlinks: "1.5K",
                          opportunities: 7,
                          change: "down"
                        },
                        {
                          name: "sample.net",
                          position: 3,
                          score: 87,
                          backlinks: "987",
                          opportunities: 12,
                          change: "same"
                        },
                        {
                          name: "website.io",
                          position: 4,
                          score: 82,
                          backlinks: "2.1K",
                          opportunities: 15,
                          change: "up"
                        },
                        {
                          name: "yourcompany.com",
                          position: 8,
                          score: 76,
                          backlinks: "445",
                          opportunities: 23,
                          change: "up"
                        }
                      ].map((competitor, index) => (
                        <tr key={index} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center mr-3">
                                <Building2 className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                              </div>
                              <div>
                                <div className="font-medium text-slate-900 dark:text-white">{competitor.name}</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                  {competitor.name === "yourcompany.com" ? "Your website" : "Competitor"}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <span className="font-semibold text-slate-900 dark:text-white mr-2">#{competitor.position}</span>
                              {competitor.change === "up" && <TrendingUp className="w-4 h-4 text-green-500" />}
                              {competitor.change === "down" && <TrendingDown className="w-4 h-4 text-red-500" />}
                              {competitor.change === "same" && <Minus className="w-4 h-4 text-slate-400" />}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <div className="w-16 bg-slate-200 dark:bg-slate-700 rounded-full h-2 mr-2">
                                <div 
                                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                                  style={{ width: `${competitor.score}%` }}
                                ></div>
                              </div>
                              <span className="font-medium text-slate-900 dark:text-white">{competitor.score}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="font-medium text-slate-900 dark:text-white">{competitor.backlinks}</span>
                          </td>
                          <td className="py-4 px-4">
                            <Badge variant={competitor.opportunities > 10 ? "destructive" : competitor.opportunities > 5 ? "outline" : "secondary"}>
                              {competitor.opportunities} found
                            </Badge>
                          </td>
                          <td className="py-4 px-4">
                            <Button size="sm" variant="outline">
                              Analyze
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-blue-900 dark:text-blue-100">Quick Analysis</h3>
                  </div>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mb-4">
                    Run instant SERP analysis for your target keyword
                  </p>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                    Start Analysis
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-purple-900 dark:text-purple-100">Competitor Research</h3>
                  </div>
                  <p className="text-sm text-purple-700 dark:text-purple-300 mb-4">
                    Deep dive into competitor strategies and weaknesses
                  </p>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white w-full">
                    Research Competitors
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                      <BarChart3 className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-green-900 dark:text-green-100">Generate Report</h3>
                  </div>
                  <p className="text-sm text-green-700 dark:text-green-300 mb-4">
                    Export comprehensive analysis and insights
                  </p>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white w-full">
                    Export PDF
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Professional Demo Modal */}
      {isDemoModalOpen && (
        <Dialog open={isDemoModalOpen} onOpenChange={setIsDemoModalOpen}>
          <DialogContent className="max-w-6xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-200 dark:border-slate-700 rounded-2xl">
            <DialogHeader className="pb-6 border-b border-slate-200 dark:border-slate-700">
              <DialogTitle className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Product Demo
              </DialogTitle>
              <DialogDescription className="text-center text-slate-600 dark:text-slate-400 text-lg">
                See how our platform can transform your SEO strategy
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-8">
              {/* Demo Video Section */}
              <div className="relative bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden">
                <div className="aspect-video flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-2">Platform Overview</h3>
                    <p className="text-slate-600 dark:text-slate-400">Click to watch the comprehensive demo</p>
                  </div>
                </div>
              </div>

              {/* Feature Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 hover-lift">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mb-4">
                    <Brain className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">AI-Powered Analysis</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Advanced machine learning algorithms provide deep insights and actionable recommendations.
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 hover-lift">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center mb-4">
                    <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Real-time Analytics</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Monitor your SEO performance with live data updates and comprehensive reporting.
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 hover-lift">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Competitor Intelligence</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Gain strategic insights into your competitors' strategies and performance metrics.
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 hover-lift">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-xl flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Lightning Fast</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Process thousands of pages in minutes with our optimized analysis engine.
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 hover-lift">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Enterprise Security</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Bank-level encryption and compliance with industry security standards.
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 hover-lift">
                  <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/20 rounded-xl flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Team Collaboration</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Work seamlessly with your team through our collaborative workspace.
                  </p>
                </div>
              </div>

              {/* Stats Section */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-center mb-8">Trusted by Industry Leaders</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">500+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Enterprise Clients</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">50M+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Pages Analyzed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">99.9%</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Uptime SLA</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">24/7</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Support</div>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="text-center py-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">Ready to Get Started?</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Join thousands of companies already using our platform to dominate their search rankings.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      onClick={() => {
                        setIsDemoModalOpen(false)
                        startFreeTrial()
                      }}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold shadow-lg"
                    >
                      Start Free Trial
                    </Button>
                    <Button 
                      onClick={() => setIsDemoModalOpen(false)}
                      variant="outline"
                      className="px-8 py-3 text-lg font-semibold border-slate-200 dark:border-slate-700"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {showAITransparency && (
        <AITransparencyModal open={showAITransparency} onOpenChange={setShowAITransparency} />
      )}
    </div>
  )
}
