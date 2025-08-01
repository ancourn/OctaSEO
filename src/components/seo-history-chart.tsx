"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from "recharts"
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Calendar, 
  Target,
  BarChart3,
  RefreshCw
} from "lucide-react"

interface SEOHistoryEntry {
  id: string
  contentId: string
  seoScore: number
  readability: number
  keywordDensity: number
  wordCount: number
  timestamp: string
  contentType: string
  keyword: string
}

interface SEOHistoryChartProps {
  contentId: string
  currentScore: number
  onRefresh?: () => void
}

export function SEOHistoryChart({ contentId, currentScore, onRefresh }: SEOHistoryChartProps) {
  const [history, setHistory] = useState<SEOHistoryEntry[]>([])
  const [loading, setLoading] = useState(false)
  const [showChart, setShowChart] = useState(false)

  const fetchHistory = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/seo-history?contentId=${contentId}&limit=20`)
      if (response.ok) {
        const data = await response.json()
        setHistory(data.history || [])
      }
    } catch (error) {
      console.error('Failed to fetch SEO history:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (showChart) {
      fetchHistory()
    }
  }, [showChart, contentId])

  // Format data for chart
  const chartData = history.map((entry, index) => ({
    index: index + 1,
    score: entry.seoScore,
    readability: entry.readability,
    date: new Date(entry.timestamp).toLocaleDateString(),
    fullDate: entry.timestamp
  })).reverse()

  // Calculate statistics
  const scores = history.map(entry => entry.seoScore)
  const averageScore = scores.length > 0 ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : 0
  const bestScore = scores.length > 0 ? Math.max(...scores) : 0
  const worstScore = scores.length > 0 ? Math.min(...scores) : 0

  // Calculate trend
  let trend: 'improving' | 'declining' | 'stable' = 'stable'
  if (scores.length >= 2) {
    const recent = scores.slice(-3)
    const previous = scores.slice(-6, -3)
    if (recent.length > 0 && previous.length > 0) {
      const recentAvg = recent.reduce((sum, score) => sum + score, 0) / recent.length
      const previousAvg = previous.reduce((sum, score) => sum + score, 0) / previous.length
      if (recentAvg > previousAvg + 3) trend = 'improving'
      else if (recentAvg < previousAvg - 3) trend = 'declining'
    }
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="w-4 h-4 text-green-600" />
      case 'declining':
        return <TrendingDown className="w-4 h-4 text-red-600" />
      default:
        return <Minus className="w-4 h-4 text-gray-600" />
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case 'improving':
        return 'text-green-600 bg-green-50'
      case 'declining':
        return 'text-red-600 bg-red-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981' // green
    if (score >= 60) return '#3b82f6' // blue
    if (score >= 40) return '#f59e0b' // yellow
    return '#ef4444' // red
  }

  if (!showChart) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            SEO Score History
          </CardTitle>
          <CardDescription>
            Track your content's SEO performance over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No History Data Yet</h3>
            <p className="text-muted-foreground mb-4">
              Analyze your content to start tracking SEO score history
            </p>
            <Button onClick={() => setShowChart(true)}>
              View History
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              SEO Score History
            </CardTitle>
            <CardDescription>
              Performance tracking for this content
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchHistory}
              disabled={loading}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </Button>
            <Badge variant="outline" className={getTrendColor()}>
              {getTrendIcon()}
              <span className="ml-1 capitalize">{trend}</span>
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Statistics Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 border rounded-lg">
            <div className="text-2xl font-bold text-primary">{currentScore}</div>
            <div className="text-xs text-muted-foreground">Current Score</div>
          </div>
          <div className="text-center p-3 border rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{averageScore}</div>
            <div className="text-xs text-muted-foreground">Average Score</div>
          </div>
          <div className="text-center p-3 border rounded-lg">
            <div className="text-2xl font-bold text-green-600">{bestScore}</div>
            <div className="text-xs text-muted-foreground">Best Score</div>
          </div>
          <div className="text-center p-3 border rounded-lg">
            <div className="text-2xl font-bold text-red-600">{worstScore}</div>
            <div className="text-xs text-muted-foreground">Worst Score</div>
          </div>
        </div>

        {/* Chart */}
        {chartData.length > 0 ? (
          <div className="space-y-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="index" 
                    tick={{ fontSize: 12 }}
                    label={{ value: 'Analysis #', position: 'insideBottom', offset: -5 }}
                  />
                  <YAxis 
                    domain={[0, 100]}
                    tick={{ fontSize: 12 }}
                    label={{ value: 'SEO Score', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    formatter={(value: number, name: string) => [
                      `${value} (${name === 'score' ? 'SEO' : 'Readability'})`,
                      name === 'score' ? 'SEO Score' : 'Readability'
                    ]}
                    labelFormatter={(label, payload) => {
                      if (payload && payload[0]) {
                        const data = payload[0].payload
                        return `Analysis #${label} - ${data.date}`
                      }
                      return `Analysis #${label}`
                    }}
                  />
                  <ReferenceLine y={currentScore} stroke="#888" strokeDasharray="3 3" />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="readability" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            {/* Legend */}
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 bg-blue-500"></div>
                <span>SEO Score</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 bg-green-500 border-dashed border-2"></div>
                <span>Readability</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 bg-gray-400 border-dashed border-2"></div>
                <span>Current Score</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <Target className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Analysis History</h3>
            <p className="text-muted-foreground">
              Run more analyses to see your SEO score trends over time
            </p>
          </div>
        )}

        {/* Recent Analyses */}
        {history.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Recent Analyses</h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {history.slice(0, 5).map((entry, index) => (
                <div key={entry.id} className="flex items-center justify-between p-2 border rounded text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getScoreColor(entry.seoScore) }}
                    ></div>
                    <span>Analysis #{history.length - index}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{entry.seoScore}</Badge>
                    <span className="text-muted-foreground text-xs">
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}