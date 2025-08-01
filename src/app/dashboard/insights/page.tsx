"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts"
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Target, 
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Calendar,
  FileText,
  Zap,
  Users,
  Settings
} from "lucide-react"

// Mock data for demonstration
const mockInsightsData = {
  overview: {
    totalAnalyses: 24,
    averageScore: 72,
    bestScore: 89,
    worstScore: 45,
    improvementTrend: 'improving' as const
  },
  scoreHistory: [
    { date: '2024-01-01', score: 65 },
    { date: '2024-01-02', score: 68 },
    { date: '2024-01-03', score: 70 },
    { date: '2024-01-04', score: 72 },
    { date: '2024-01-05', score: 75 },
    { date: '2024-01-06', score: 78 },
    { date: '2024-01-07', score: 72 }
  ],
  keywordPerformance: [
    { keyword: 'seo tips', score: 85, volume: 'High' },
    { keyword: 'content optimization', score: 78, volume: 'Medium' },
    { keyword: 'meta description', score: 72, volume: 'Medium' },
    { keyword: 'heading structure', score: 68, volume: 'Low' },
    { keyword: 'alt text', score: 45, volume: 'Low' }
  ],
  commonIssues: [
    { issue: 'Missing meta descriptions', count: 12, severity: 'high' },
    { issue: 'Poor heading structure', count: 8, severity: 'medium' },
    { issue: 'Missing alt text', count: 15, severity: 'medium' },
    { issue: 'Keyword stuffing', count: 3, severity: 'high' },
    { issue: 'Thin content', count: 6, severity: 'low' }
  ],
  topPages: [
    { page: '/blog/seo-tips', score: 89, views: 1250 },
    { page: '/blog/content-optimization', score: 85, views: 980 },
    { page: '/services/seo-audit', score: 78, views: 750 },
    { page: '/about', score: 72, views: 620 },
    { page: '/contact', score: 65, views: 340 }
  ]
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export default function InsightsDashboard() {
  const [data, setData] = useState(mockInsightsData)
  const [loading, setLoading] = useState(false)

  const refreshData = async () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setData(mockInsightsData)
      setLoading(false)
    }, 1000)
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="w-4 h-4 text-green-600" />
      case 'declining':
        return <TrendingDown className="w-4 h-4 text-red-600" />
      default:
        return <BarChart3 className="w-4 h-4 text-gray-600" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'text-red-600 bg-red-50'
      case 'medium':
        return 'text-yellow-600 bg-yellow-50'
      case 'low':
        return 'text-blue-600 bg-blue-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">SEO Insights Dashboard</h1>
            <p className="text-muted-foreground">
              Comprehensive analytics and performance metrics for your SEO efforts
            </p>
          </div>
          <Button onClick={refreshData} disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh Data
          </Button>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Analyses</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.overview.totalAnalyses}</div>
              <p className="text-xs text-muted-foreground">
                Content pieces analyzed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.overview.averageScore}</div>
              <p className="text-xs text-muted-foreground">
                Across all content
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Best Score</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{data.overview.bestScore}</div>
              <p className="text-xs text-muted-foreground">
                Top performing content
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Trend</CardTitle>
              {getTrendIcon(data.overview.improvementTrend)}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold capitalize">{data.overview.improvementTrend}</div>
              <p className="text-xs text-muted-foreground">
                Last 7 days
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Score Over Time */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                SEO Score Trend
              </CardTitle>
              <CardDescription>
                Your SEO performance over the last 7 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.scoreHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: 12 }}
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { weekday: 'short' })}
                    />
                    <YAxis domain={[0, 100]} />
                    <Tooltip 
                      labelFormatter={(value) => new Date(value).toLocaleDateString()}
                      formatter={(value) => [value, 'SEO Score']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Keyword Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Keyword Performance
              </CardTitle>
              <CardDescription>
                SEO scores for your target keywords
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.keywordPerformance} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="keyword" type="category" width={80} tick={{ fontSize: 10 }} />
                    <Tooltip formatter={(value) => [value, 'SEO Score']} />
                    <Bar dataKey="score" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Issues and Top Pages */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Common Issues */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Common SEO Issues
              </CardTitle>
              <CardDescription>
                Most frequent issues found across your content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.commonIssues.map((issue, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{issue.issue}</div>
                      <div className="text-xs text-muted-foreground">
                        Found in {issue.count} content pieces
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getSeverityColor(issue.severity)}>
                        {issue.severity}
                      </Badge>
                      <div className="w-16">
                        <Progress 
                          value={(issue.count / Math.max(...data.commonIssues.map(i => i.count))) * 100} 
                          className="h-2" 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Performing Pages */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Top Performing Pages
              </CardTitle>
              <CardDescription>
                Your best content ranked by SEO score
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.topPages.map((page, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-sm truncate">{page.page}</div>
                      <div className="text-xs text-muted-foreground">
                        {page.views} views
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={page.score >= 80 ? 'default' : page.score >= 60 ? 'secondary' : 'outline'}
                      >
                        {page.score}
                      </Badge>
                      <div className="w-12">
                        <Progress 
                          value={page.score} 
                          className="h-2" 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Common tasks to improve your SEO performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col">
                <FileText className="w-6 h-6 mb-2" />
                <span>Analyze New Content</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Target className="w-6 h-6 mb-2" />
                <span>Keyword Research</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Settings className="w-6 h-6 mb-2" />
                <span>Technical Audit</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}