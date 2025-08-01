"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import { 
  Lightbulb, 
  TrendingUp, 
  TrendingDown, 
  Info,
  CheckCircle,
  AlertTriangle,
  Target,
  Zap,
  Users,
  Settings
} from "lucide-react"

interface SEOExplanationProps {
  explanation: {
    overallScore: {
      rationale: string
      keyFactors: string[]
      improvementPotential: string
    }
    categoryBreakdown: {
      contentQuality: {
        score: number
        explanation: string
        strengths: string[]
        weaknesses: string[]
      }
      technicalSEO: {
        score: number
        explanation: string
        strengths: string[]
        weaknesses: string[]
      }
      userExperience: {
        score: number
        explanation: string
        strengths: string[]
        weaknesses: string[]
      }
      keywordOptimization: {
        score: number
        explanation: string
        strengths: string[]
        weaknesses: string[]
      }
    }
    scoreJustification: {
      whyThisScore: string
      whatItMeans: string
      howToImprove: string
      quickWins: string[]
      longTermStrategy: string[]
    }
  }
}

export function SEOExplanation({ explanation }: SEOExplanationProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-200'
    if (score >= 60) return 'text-blue-600 bg-blue-50 border-blue-200'
    if (score >= 40) return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    return 'text-red-600 bg-red-50 border-red-200'
  }

  const getScoreIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="w-4 h-4" />
    if (score >= 60) return <Info className="w-4 h-4" />
    if (score >= 40) return <AlertTriangle className="w-4 h-4" />
    return <AlertTriangle className="w-4 h-4" />
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'contentQuality':
        return <Target className="w-5 h-5" />
      case 'technicalSEO':
        return <Settings className="w-5 h-5" />
      case 'userExperience':
        return <Users className="w-5 h-5" />
      case 'keywordOptimization':
        return <Zap className="w-5 h-5" />
      default:
        return <Info className="w-5 h-5" />
    }
  }

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'contentQuality':
        return 'Content Quality'
      case 'technicalSEO':
        return 'Technical SEO'
      case 'userExperience':
        return 'User Experience'
      case 'keywordOptimization':
        return 'Keyword Optimization'
      default:
        return category
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          Why This Score?
        </CardTitle>
        <CardDescription>
          Detailed explanation of your SEO score and how to improve it
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Score Explanation */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Overall Score Rationale</h4>
          <p className="text-sm text-muted-foreground">{explanation.overallScore.rationale}</p>
          
          <div className="space-y-2">
            <h5 className="font-medium text-xs">Key Factors Influencing Your Score:</h5>
            <div className="flex flex-wrap gap-2">
              {explanation.overallScore.keyFactors.map((factor, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {factor}
                </Badge>
              ))}
            </div>
          </div>

          <div className="p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="font-medium text-sm">Improvement Potential</span>
            </div>
            <p className="text-xs text-muted-foreground">{explanation.overallScore.improvementPotential}</p>
          </div>
        </div>

        <Separator />

        {/* Category Breakdown */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm">Category Breakdown</h4>
          
          <Accordion type="single" collapsible className="w-full">
            {Object.entries(explanation.categoryBreakdown).map(([category, data]) => (
              <AccordionItem key={category} value={category}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3 flex-1">
                    {getCategoryIcon(category)}
                    <span className="font-medium text-sm">{getCategoryName(category)}</span>
                    <Badge 
                      variant="outline" 
                      className={`ml-auto ${getScoreColor(data.score)}`}
                    >
                      {getScoreIcon(data.score)}
                      <span className="ml-1">{data.score}</span>
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{data.explanation}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <h5 className="font-medium text-xs text-green-600">Strengths</h5>
                      <ul className="space-y-1">
                        {data.strengths.map((strength, index) => (
                          <li key={index} className="text-xs text-muted-foreground flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="space-y-2">
                      <h5 className="font-medium text-xs text-red-600">Areas for Improvement</h5>
                      <ul className="space-y-1">
                        {data.weaknesses.map((weakness, index) => (
                          <li key={index} className="text-xs text-muted-foreground flex items-center gap-2">
                            <AlertTriangle className="w-3 h-3 text-red-600 flex-shrink-0" />
                            {weakness}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <Separator />

        {/* Score Justification */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm">What This Score Means</h4>
          
          <div className="space-y-3">
            <div className="p-3 border rounded-lg">
              <h5 className="font-medium text-xs mb-1">Why This Score?</h5>
              <p className="text-xs text-muted-foreground">{explanation.scoreJustification.whyThisScore}</p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <h5 className="font-medium text-xs mb-1">What It Means for Your Content</h5>
              <p className="text-xs text-muted-foreground">{explanation.scoreJustification.whatItMeans}</p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <h5 className="font-medium text-xs mb-1">How to Improve</h5>
              <p className="text-xs text-muted-foreground mb-2">{explanation.scoreJustification.howToImprove}</p>
              
              <div className="space-y-2">
                <div>
                  <h6 className="font-medium text-xs text-blue-600">Quick Wins</h6>
                  <ul className="space-y-1">
                    {explanation.scoreJustification.quickWins.map((win, index) => (
                      <li key={index} className="text-xs text-muted-foreground flex items-center gap-2">
                        <Zap className="w-3 h-3 text-blue-600 flex-shrink-0" />
                        {win}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h6 className="font-medium text-xs text-purple-600">Long-term Strategy</h6>
                  <ul className="space-y-1">
                    {explanation.scoreJustification.longTermStrategy.map((strategy, index) => (
                      <li key={index} className="text-xs text-muted-foreground flex items-center gap-2">
                        <TrendingUp className="w-3 h-3 text-purple-600 flex-shrink-0" />
                        {strategy}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}