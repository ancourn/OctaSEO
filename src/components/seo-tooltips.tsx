"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { 
  Type, 
  FileText, 
  Heading, 
  Image as ImageIcon, 
  Link, 
  Info,
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  Target
} from "lucide-react"

interface SEOTooltipData {
  title: {
    status: 'good' | 'warning' | 'error'
    message: string
    recommendation: string
    whyItMatters: string
  }
  metaDescription: {
    status: 'good' | 'warning' | 'error'
    message: string
    recommendation: string
    whyItMatters: string
  }
  headings: {
    status: 'good' | 'warning' | 'error'
    message: string
    recommendation: string
    whyItMatters: string
  }
  images: {
    status: 'good' | 'warning' | 'error'
    message: string
    recommendation: string
    whyItMatters: string
  }
  links: {
    status: 'good' | 'warning' | 'error'
    message: string
    recommendation: string
    whyItMatters: string
  }
}

interface SEOTooltipsProps {
  tooltipData: SEOTooltipData
  onElementClick?: (element: string) => void
}

export function SEOTooltips({ tooltipData, onElementClick }: SEOTooltipsProps) {
  const [expandedElement, setExpandedElement] = useState<string | null>(null)

  const getStatusIcon = (status: 'good' | 'warning' | 'error') => {
    switch (status) {
      case 'good':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-red-600" />
    }
  }

  const getStatusColor = (status: 'good' | 'warning' | 'error') => {
    switch (status) {
      case 'good':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'warning':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'error':
        return 'text-red-600 bg-red-50 border-red-200'
    }
  }

  const getStatusBadge = (status: 'good' | 'warning' | 'error') => {
    switch (status) {
      case 'good':
        return <Badge className="bg-green-100 text-green-800">Good</Badge>
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800">Needs Work</Badge>
      case 'error':
        return <Badge className="bg-red-100 text-red-800">Poor</Badge>
    }
  }

  const tooltipElements = [
    {
      id: 'title',
      icon: <Type className="w-5 h-5" />,
      label: 'Title Tag',
      data: tooltipData.title
    },
    {
      id: 'metaDescription',
      icon: <FileText className="w-5 h-5" />,
      label: 'Meta Description',
      data: tooltipData.metaDescription
    },
    {
      id: 'headings',
      icon: <Heading className="w-5 h-5" />,
      label: 'Headings',
      data: tooltipData.headings
    },
    {
      id: 'images',
      icon: <ImageIcon className="w-5 h-5" />,
      label: 'Image Alt Text',
      data: tooltipData.images
    },
    {
      id: 'links',
      icon: <Link className="w-5 h-5" />,
      label: 'Links',
      data: tooltipData.links
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5" />
          SEO Coaching Tips
        </CardTitle>
        <CardDescription>
          Click on any element to get detailed optimization recommendations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tooltipElements.map((element) => (
            <TooltipProvider key={element.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${getStatusColor(element.data.status)}`}
                    onClick={() => {
                      setExpandedElement(expandedElement === element.id ? null : element.id)
                      onElementClick?.(element.id)
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {element.icon}
                        <span className="font-medium text-sm">{element.label}</span>
                      </div>
                      {getStatusIcon(element.data.status)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {element.data.message}
                    </div>
                    <div className="mt-2">
                      {getStatusBadge(element.data.status)}
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-xs">
                  <div className="space-y-2">
                    <div className="font-medium text-sm">{element.label}</div>
                    <div className="text-xs">{element.data.message}</div>
                    <div className="text-xs font-medium text-blue-600">
                      Click for details
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>

        {/* Expanded Detail View */}
        {expandedElement && (
          <div className="mt-4 p-4 border rounded-lg bg-muted">
            {(() => {
              const element = tooltipElements.find(el => el.id === expandedElement)
              if (!element) return null

              return (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {element.icon}
                      <h4 className="font-semibold">{element.label}</h4>
                      {getStatusBadge(element.data.status)}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setExpandedElement(null)}
                    >
                      ×
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <h5 className="font-medium text-xs text-muted-foreground mb-1">Current Status</h5>
                      <p className="text-sm">{element.data.message}</p>
                    </div>

                    <div>
                      <h5 className="font-medium text-xs text-muted-foreground mb-1">Recommendation</h5>
                      <div className="flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm">{element.data.recommendation}</p>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-medium text-xs text-muted-foreground mb-1">Why This Matters</h5>
                      <div className="flex items-start gap-2">
                        <Info className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm">{element.data.whyItMatters}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        // Scroll to the relevant input field
                        const input = document.querySelector(
                          element.id === 'title' ? 'input[placeholder*="title"]' :
                          element.id === 'metaDescription' ? 'textarea' :
                          element.id === 'headings' ? 'textarea' :
                          '#'
                        )
                        if (input && input instanceof HTMLElement) {
                          input.scrollIntoView({ behavior: 'smooth', block: 'center' })
                          input.focus()
                        }
                      }}
                    >
                      Edit {element.label}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setExpandedElement(null)}
                    >
                      Close
                    </Button>
                  </div>
                </div>
              )
            })()}
          </div>
        )}

        {/* Quick Tips Summary */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-4 h-4 text-blue-600" />
            <span className="font-medium text-sm text-blue-900">Quick Tips</span>
          </div>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Include your main keyword in the title and first paragraph</li>
            <li>• Keep meta descriptions under 160 characters</li>
            <li>• Use proper heading hierarchy (H1 → H2 → H3)</li>
            <li>• Add descriptive alt text to all images</li>
            <li>• Include both internal and external links</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

// Helper function to generate tooltip data from analysis results
export function generateTooltipData(analysis: any): SEOTooltipData {
  return {
    title: {
      status: analysis.metaElements?.titleLength >= 30 && analysis.metaElements?.titleLength <= 60 ? 'good' : 
             analysis.metaElements?.titleLength > 0 ? 'warning' : 'error',
      message: analysis.metaElements?.titleLength > 0 ? 
        `Title is ${analysis.metaElements.titleLength} characters` : 
        'Title tag is missing',
      recommendation: analysis.metaElements?.titleLength > 60 ? 
        'Shorten title to 50-60 characters for better SEO' :
        analysis.metaElements?.titleLength === 0 ?
        'Add a compelling title with your main keyword' :
        'Good title length, consider adding power words',
      whyItMatters: 'Title tags are crucial for search engine rankings and click-through rates in search results.'
    },
    metaDescription: {
      status: analysis.metaElements?.descriptionLength >= 120 && analysis.metaElements?.descriptionLength <= 160 ? 'good' :
             analysis.metaElements?.descriptionLength > 0 ? 'warning' : 'error',
      message: analysis.metaElements?.descriptionLength > 0 ?
        `Meta description is ${analysis.metaElements.descriptionLength} characters` :
        'Meta description is missing',
      recommendation: analysis.metaElements?.descriptionLength > 160 ?
        'Shorten meta description to 150-160 characters' :
        analysis.metaElements?.descriptionLength === 0 ?
        'Write a compelling meta description with your main keyword' :
        'Good length, consider adding a call-to-action',
      whyItMatters: 'Meta descriptions appear in search results and significantly impact click-through rates.'
    },
    headings: {
      status: analysis.contentStructure?.headings?.h2 > 0 ? 'good' : 'warning',
      message: analysis.contentStructure?.headings?.h2 > 0 ?
        `Content has ${analysis.contentStructure.headings.h2} H2 headings` :
        'No H2 headings found',
      recommendation: analysis.contentStructure?.headings?.h2 > 0 ?
        'Consider adding H3 headings for better structure' :
        'Add H2 headings to break up content and improve readability',
      whyItMatters: 'Proper heading structure helps search engines understand content hierarchy and improves user experience.'
    },
    images: {
      status: 'warning', // Always show warning as we can't detect alt text in this demo
      message: 'Image alt text needs review',
      recommendation: 'Add descriptive alt text to all images including relevant keywords',
      whyItMatters: 'Alt text improves accessibility and helps search engines understand image content.'
    },
    links: {
      status: analysis.linking?.internal > 0 ? 'good' : 'warning',
      message: analysis.linking?.internal > 0 ?
        `Content has ${analysis.linking.internal} internal links` :
        'No internal links found',
      recommendation: analysis.linking?.internal > 0 ?
        'Consider adding external links to authoritative sources' :
        'Add internal links to related content on your site',
      whyItMatters: 'Internal links help with site navigation and distribute page authority, while external links build credibility.'
    }
  }
}