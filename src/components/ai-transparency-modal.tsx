"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Brain, 
  Shield, 
  Zap, 
  Info, 
  CheckCircle, 
  AlertTriangle,
  Database,
  Globe,
  Lock
} from "lucide-react"

interface AITransparencyModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AITransparencyModal({ open, onOpenChange }: AITransparencyModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            How AI Works at SEO AI Pro
          </DialogTitle>
          <DialogDescription>
            Transparency about our AI-powered SEO analysis technology
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* AI Method Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold">AI Method & Technology</h3>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                Our SEO analysis uses advanced large language models (LLMs) specifically trained for 
                search engine optimization. The AI analyzes your content through multiple lenses:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Content structure and readability analysis</li>
                <li>Keyword optimization and semantic relevance</li>
                <li>Technical SEO best practices compliance</li>
                <li>User experience and engagement factors</li>
                <li>Competitive landscape positioning</li>
              </ul>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="secondary">
                  <Globe className="w-3 h-3 mr-1" />
                  Multi-Model Support
                </Badge>
                <Badge variant="outline">
                  <Database className="w-3 h-3 mr-1" />
                  Real-time Analysis
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* AI Capabilities */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold">What AI Can Do</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 border rounded-lg">
                <h4 className="font-medium text-sm mb-2">Content Analysis</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Readability scoring</li>
                  <li>• Keyword density optimization</li>
                  <li>• Content structure evaluation</li>
                  <li>• Meta element analysis</li>
                </ul>
              </div>
              <div className="p-3 border rounded-lg">
                <h4 className="font-medium text-sm mb-2">Technical SEO</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Performance optimization</li>
                  <li>• Mobile-friendliness</li>
                  <li>• Indexing analysis</li>
                  <li>• Security assessment</li>
                </ul>
              </div>
              <div className="p-3 border rounded-lg">
                <h4 className="font-medium text-sm mb-2">Keyword Research</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Search intent analysis</li>
                  <li>• Competition assessment</li>
                  <li>• Opportunity identification</li>
                  <li>• Trend analysis</li>
                </ul>
              </div>
              <div className="p-3 border rounded-lg">
                <h4 className="font-medium text-sm mb-2">Competitor Analysis</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Market positioning</li>
                  <li>• Content gap analysis</li>
                  <li>• Strategic recommendations</li>
                  <li>• Performance benchmarking</li>
                </ul>
              </div>
            </div>
          </div>

          <Separator />

          {/* Limitations Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <h3 className="font-semibold">AI Limitations</h3>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                While our AI provides powerful insights, it's important to understand its limitations:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>AI cannot access real-time search engine data or current rankings</li>
                <li>Analysis is based on general SEO best practices, not site-specific data</li>
                <li>Results should be combined with human expertise and business context</li>
                <li>AI recommendations may not account for recent algorithm changes</li>
                <li>Local SEO factors may require additional manual analysis</li>
              </ul>
            </div>
          </div>

          <Separator />

          {/* Data Usage & Privacy */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold">Data Usage & Privacy</h3>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2 mb-2">
                <Lock className="w-4 h-4" />
                <span className="font-medium">Private by Default</span>
              </div>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Your content is analyzed anonymously and temporarily</li>
                <li>We do not store your content or use it for training</li>
                <li>Analysis sessions are encrypted and isolated</li>
                <li>No personal data is shared with third parties</li>
                <li>You retain full ownership of your content and analysis results</li>
              </ul>
            </div>
          </div>

          <Separator />

          {/* Best Practices */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold">Best Practices</h3>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                To get the most accurate and helpful AI analysis:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Provide complete, well-structured content for analysis</li>
                <li>Specify your target audience and business goals</li>
                <li>Use specific, relevant keywords for your content</li>
                <li>Review AI recommendations alongside your expertise</li>
                <li>Implement changes gradually and monitor results</li>
                <li>Combine AI insights with manual SEO audits</li>
              </ul>
            </div>
          </div>

          {/* Legal Disclaimer */}
          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium text-sm mb-2">Legal Disclaimer</h4>
            <p className="text-xs text-muted-foreground">
              AI-generated SEO recommendations are provided for informational purposes only. 
              Search engine algorithms change frequently, and results may vary. We do not 
              guarantee specific ranking improvements or business outcomes. Always consult with 
              qualified SEO professionals for critical business decisions.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}