'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Copy, 
  Download, 
  ExternalLink, 
  MessageCircle, 
  Heart, 
  Star,
  Trophy,
  Rocket,
  Zap,
  Target,
  Users,
  TrendingUp,
  CheckCircle,
  Calendar,
  Image,
  Video,
  FileText,
  Share2,
  Gift,
  Award,
  BarChart3
} from 'lucide-react';

interface ProductHuntPost {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  firstComment: string;
  gallery: string[];
  videoUrl?: string;
  launchDate: string;
  launchTime: string;
  hunter: string;
  makerCount: number;
}

interface CommentTemplate {
  type: 'welcome' | 'feature' | 'question' | 'testimonial';
  content: string;
  timing: string;
  priority: 'high' | 'medium' | 'low';
}

interface LaunchAsset {
  name: string;
  type: 'image' | 'video' | 'document' | 'link';
  description: string;
  url: string;
  size: string;
  required: boolean;
}

export function ProductHuntLaunch() {
  const [post, setPost] = useState<ProductHuntPost>({
    title: 'SEO AI Pro - AI-powered SEO optimization that actually works',
    subtitle: 'Get 40% more organic traffic with real-time AI analysis and competitive intelligence',
    description: `SEO AI Pro is revolutionizing how businesses approach search engine optimization. Our AI-powered platform provides real-time analysis, competitive intelligence, and actionable recommendations that help you rank higher and drive more organic traffic.

Key Features:
• Real-time AI-powered content analysis
• Advanced competitive intelligence tools
• Automated keyword research and clustering
• Technical SEO audit with actionable fixes
• Semantic enrichment and LSI keyword suggestions
• Comprehensive analytics and reporting

What makes us different:
- No more guesswork - get data-driven recommendations
- Save 60% of time spent on SEO optimization
- See 40% average increase in organic traffic
- 3x improvement in keyword rankings
- Perfect for marketers, content creators, and SEO professionals

Early beta users are seeing incredible results:
• Marketing agencies: 67% increase in client traffic
• E-commerce stores: 45% increase in organic revenue
• SaaS companies: 180% improvement in keyword rankings
• Content creators: 52% growth in audience

Launch Special: Get 50% off your first 3 months with code LAUNCH50

Join thousands of marketers already transforming their SEO strategy with AI!`,
    tags: ['SEO', 'AI', 'Marketing', 'SaaS', 'Productivity', 'Analytics'],
    firstComment: `Hey Product Hunt! 🎉

I'm [Your Name], founder of SEO AI Pro. After spending years in digital marketing and seeing how much time and money businesses waste on ineffective SEO tools, I knew there had to be a better way.

SEO AI Pro was born from the frustration of existing tools that provide generic recommendations without real context. Our AI analyzes your content in real-time, understands your competitive landscape, and gives you actionable insights that actually move the needle.

What makes me most proud is seeing our users achieve results like:
• 40% average increase in organic traffic
• 60% reduction in SEO workload
• 3x improvement in keyword rankings

We're just getting started! In the pipeline we have:
• Mobile app for on-the-go optimization
• Advanced API for developers
• Team collaboration features
• Integration with popular CMS platforms

I'd love to hear your questions and feedback. What SEO challenges are you currently facing? How can we help you achieve better results?

Happy to answer any questions! 🚀`,
    gallery: [
      'dashboard-overview.png',
      'analysis-results.png',
      'competitive-intelligence.png',
      'keyword-research.png'
    ],
    videoUrl: 'https://example.com/demo-video',
    launchDate: '2024-03-01',
    launchTime: '09:00 EST',
    hunter: 'Your Name',
    makerCount: 3
  });

  const commentTemplates: CommentTemplate[] = [
    {
      type: 'welcome',
      content: 'Welcome to Product Hunt! 🎉 We\'re excited to share SEO AI Pro with you all. Ask us anything about SEO, AI, or how we can help you rank higher!',
      timing: 'Launch time',
      priority: 'high'
    },
    {
      type: 'feature',
      content: 'One of our most powerful features is the real-time competitive intelligence. We analyze your top competitors and tell you exactly what they\'re doing to rank - then show you how to do it better! 🚀',
      timing: '30 minutes after launch',
      priority: 'high'
    },
    {
      type: 'question',
      content: 'Quick question for the community: What\'s your biggest SEO challenge right now? We\'d love to know how we can help solve it! 👇',
      timing: '1 hour after launch',
      priority: 'medium'
    },
    {
      type: 'testimonial',
      content: 'Just got this amazing feedback from a beta user: "SEO AI Pro helped me increase my organic traffic by 67% in just 2 months. This is a game-changer!" 🎉',
      timing: '2 hours after launch',
      priority: 'medium'
    }
  ];

  const launchAssets: LaunchAsset[] = [
    {
      name: 'Product Screenshots',
      type: 'image',
      description: 'High-quality screenshots of the dashboard and key features',
      url: '/assets/product-hunt/screenshots.zip',
      size: '15MB',
      required: true
    },
    {
      name: 'Demo Video',
      type: 'video',
      description: '2-minute product demonstration video',
      url: '/assets/product-hunt/demo-video.mp4',
      size: '45MB',
      required: true
    },
    {
      name: 'Logo Pack',
      type: 'image',
      description: 'Various logo formats for different use cases',
      url: '/assets/product-hunt/logos.zip',
      size: '5MB',
      required: true
    },
    {
      name: 'Launch Checklist',
      type: 'document',
      description: 'Pre-launch checklist and timeline',
      url: '/assets/product-hunt/launch-checklist.pdf',
      size: '2MB',
      required: false
    },
    {
      name: 'Comment Templates',
      type: 'document',
      description: 'Pre-written comment templates for launch day',
      url: '/assets/product-hunt/comment-templates.txt',
      size: '1MB',
      required: false
    }
  ];

  const launchChecklist = [
    { task: 'Create Product Hunt account', completed: true, critical: true },
    { task: 'Prepare all assets', completed: true, critical: true },
    { task: 'Write and review post copy', completed: true, critical: true },
    { task: 'Prepare first comment', completed: true, critical: true },
    { task: 'Schedule launch time', completed: true, critical: true },
    { task: 'Notify team and community', completed: false, critical: true },
    { task: 'Prepare response templates', completed: false, critical: false },
    { task: 'Set up analytics tracking', completed: false, critical: true },
    { task: 'Test video and image uploads', completed: false, critical: true },
    { task: 'Prepare maker team', completed: false, critical: false }
  ];

  const engagementStrategy = [
    {
      time: 'T-1 week',
      action: 'Tease launch on social media',
      details: 'Build anticipation with countdown and sneak peeks'
    },
    {
      time: 'T-3 days',
      action: 'Notify email list',
      details: 'Send announcement to waitlist and beta users'
    },
    {
      time: 'T-1 day',
      action: 'Final preparations',
      details: 'Test all assets, prepare team, schedule posts'
    },
    {
      time: 'Launch Time',
      action: 'Post goes live',
      details: 'Engage with every comment, share on social media'
    },
    {
      time: 'First Hour',
      action: 'Rapid engagement',
      details: 'Respond to all comments within 5 minutes'
    },
    {
      time: 'First 24 Hours',
      action: 'Maintain momentum',
      details: 'Regular updates, share milestones, engage community'
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const downloadAsset = (asset: LaunchAsset) => {
    alert(`Downloading ${asset.name}...`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Product Hunt Launch</h2>
        <p className="text-muted-foreground">
          Complete launch preparation for Product Hunt debut
        </p>
      </div>

      <Tabs defaultValue="post" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="post">Post Content</TabsTrigger>
          <TabsTrigger value="assets">Launch Assets</TabsTrigger>
          <TabsTrigger value="strategy">Engagement Strategy</TabsTrigger>
          <TabsTrigger value="checklist">Launch Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="post" className="space-y-6">
          {/* Post Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Product Hunt Post Preview</CardTitle>
              <CardDescription>How your post will appear on Product Hunt</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Rocket className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-xl font-bold">{post.title}</h3>
                      <Badge variant="secondary">SEO</Badge>
                      <Badge variant="secondary">AI</Badge>
                    </div>
                    <p className="text-lg text-muted-foreground mb-3">{post.subtitle}</p>
                    <div className="prose prose-sm max-w-none">
                      <p className="whitespace-pre-line">{post.description}</p>
                    </div>
                    <div className="flex items-center space-x-4 mt-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>Launch: {post.launchDate} at {post.launchTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{post.makerCount} makers</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Post Editor */}
          <Card>
            <CardHeader>
              <CardTitle>Post Editor</CardTitle>
              <CardDescription>Customize your Product Hunt post</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Title</label>
                <Input 
                  value={post.title} 
                  onChange={(e) => setPost({...post, title: e.target.value})}
                  placeholder="Product title"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Subtitle</label>
                <Input 
                  value={post.subtitle} 
                  onChange={(e) => setPost({...post, subtitle: e.target.value})}
                  placeholder="Catchy subtitle"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea 
                  value={post.description} 
                  onChange={(e) => setPost({...post, description: e.target.value})}
                  rows={12}
                  placeholder="Product description"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Tags (comma-separated)</label>
                <Input 
                  value={post.tags.join(', ')} 
                  onChange={(e) => setPost({...post, tags: e.target.value.split(',').map(tag => tag.trim())})}
                  placeholder="SEO, AI, Marketing, SaaS"
                />
              </div>

              <div className="flex space-x-2">
                <Button onClick={() => copyToClipboard(post.title)}>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy Title
                </Button>
                <Button variant="outline" onClick={() => copyToClipboard(post.description)}>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy Description
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* First Comment */}
          <Card>
            <CardHeader>
              <CardTitle>First Comment</CardTitle>
              <CardDescription>The first comment from the maker - crucial for engagement</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea 
                value={post.firstComment} 
                onChange={(e) => setPost({...post, firstComment: e.target.value})}
                rows={8}
                placeholder="First comment from the maker..."
              />
              <div className="flex space-x-2">
                <Button onClick={() => copyToClipboard(post.firstComment)}>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy Comment
                </Button>
                <Button variant="outline">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  Save Template
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Comment Templates */}
          <Card>
            <CardHeader>
              <CardTitle>Comment Templates</CardTitle>
              <CardDescription>Pre-written comments for different engagement scenarios</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {commentTemplates.map((template, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{template.type}</Badge>
                        <Badge variant={template.priority === 'high' ? 'default' : 'secondary'}>
                          {template.priority}
                        </Badge>
                      </div>
                      <span className="text-sm text-muted-foreground">{template.timing}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{template.content}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(template.content)}
                    >
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assets" className="space-y-6">
          {/* Required Assets */}
          <Card>
            <CardHeader>
              <CardTitle>Launch Assets</CardTitle>
              <CardDescription>All the assets you need for a successful Product Hunt launch</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {launchAssets.map((asset, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        {asset.type === 'image' && <Image className="w-5 h-5 text-primary" />}
                        {asset.type === 'video' && <Video className="w-5 h-5 text-primary" />}
                        {asset.type === 'document' && <FileText className="w-5 h-5 text-primary" />}
                        {asset.type === 'link' && <ExternalLink className="w-5 h-5 text-primary" />}
                      </div>
                      <div>
                        <div className="font-medium flex items-center space-x-2">
                          {asset.name}
                          {asset.required && <Badge variant="destructive" className="text-xs">Required</Badge>}
                        </div>
                        <div className="text-sm text-muted-foreground">{asset.description}</div>
                        <div className="text-xs text-muted-foreground">{asset.size}</div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadAsset(asset)}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Asset Preparation Guide */}
          <Card>
            <CardHeader>
              <CardTitle>Asset Preparation Guide</CardTitle>
              <CardDescription>Best practices for Product Hunt assets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Images & Screenshots</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Use 1200x800px for main images</li>
                    <li>• Show real interface, not mockups</li>
                    <li>• Highlight key features and benefits</li>
                    <li>• Use consistent branding</li>
                    <li>• Include text overlays for context</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Demo Video</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Keep it under 2 minutes</li>
                    <li>• Show real product in action</li>
                    <li>• Focus on solving user problems</li>
                    <li>• Include clear call-to-action</li>
                    <li>• Add captions for accessibility</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Post Copy</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Start with clear value proposition</li>
                    <li>• Use bullet points for features</li>
                    <li>• Include social proof</li>
                    <li>• Add clear call-to-action</li>
                    <li>• Keep it concise and scannable</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Launch Strategy</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Launch at 9:00 AM EST</li>
                    <li>• Engage with every comment</li>
                    <li>• Share on social media</li>
                    <li>• Notify your community</li>
                    <li>• Monitor analytics closely</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="strategy" className="space-y-6">
          {/* Engagement Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Engagement Strategy Timeline</CardTitle>
              <CardDescription>Step-by-step plan for launch day engagement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {engagementStrategy.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium">{item.time}</h4>
                        <Badge variant="outline">{item.action}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Success Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Success Metrics</CardTitle>
              <CardDescription>Key performance indicators for Product Hunt launch</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-3xl font-bold text-primary">#1</div>
                  <div className="text-sm text-muted-foreground">Target Position</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Target Upvotes</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-3xl font-bold text-primary">100+</div>
                  <div className="text-sm text-muted-foreground">Target Comments</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Community Engagement Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Community Engagement Tips</CardTitle>
              <CardDescription>Best practices for engaging with the Product Hunt community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Do's</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Respond to every comment within 5 minutes</li>
                    <li>• Be authentic and transparent</li>
                    <li>• Share your story and vision</li>
                    <li>• Ask questions to encourage discussion</li>
                    <li>• Thank people for their feedback</li>
                    <li>• Share behind-the-scenes insights</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Don'ts</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Don't be overly promotional</li>
                    <li>• Don't ignore negative feedback</li>
                    <li>• Don't use generic responses</li>
                    <li>• Don't ask for upvotes directly</li>
                    <li>• Don't engage in arguments</li>
                    <li>• Don't disappear after launch</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist" className="space-y-6">
          {/* Launch Checklist */}
          <Card>
            <CardHeader>
              <CardTitle>Launch Checklist</CardTitle>
              <CardDescription>Pre-launch preparation checklist</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {launchChecklist.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        item.completed ? 'bg-primary border-primary' : 'border-muted-foreground'
                      }`}>
                        {item.completed && <CheckCircle className="w-3 h-3 text-primary-foreground" />}
                      </div>
                      <div>
                        <div className="font-medium">{item.task}</div>
                        {item.critical && (
                          <Badge variant="destructive" className="text-xs">Critical</Badge>
                        )}
                      </div>
                    </div>
                    <Badge variant={item.completed ? 'default' : 'outline'}>
                      {item.completed ? 'Done' : 'Pending'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Launch Day Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Launch Day Timeline</CardTitle>
              <CardDescription>Hour-by-hour plan for launch day</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { time: '8:00 AM EST', action: 'Final checks and team briefing' },
                  { time: '8:30 AM EST', action: 'Post goes live - engage immediately' },
                  { time: '9:00 AM EST', action: 'Share on all social media channels' },
                  { time: '10:00 AM EST', action: 'Send launch announcement to email list' },
                  { time: '12:00 PM EST', action: 'Post mid-day update and milestone' },
                  { time: '3:00 PM EST', action: 'Share user testimonials and feedback' },
                  { time: '6:00 PM EST', action: 'End of day recap and thank you' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-16 text-sm font-medium">{item.time}</div>
                    <div className="flex-1 p-3 border rounded-lg">
                      {item.action}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Post-Launch Follow-up */}
          <Card>
            <CardHeader>
              <CardTitle>Post-Launch Follow-up</CardTitle>
              <CardDescription>Activities for the week after launch</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-3">Immediate Follow-up (24-48 hours)</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Thank everyone for their support</li>
                    <li>• Share final results and metrics</li>
                    <li>• Follow up with interested users</li>
                    <li>• Update all social media profiles</li>
                    <li>• Send personal thank you notes</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Long-term Follow-up (1 week)</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Analyze launch performance</li>
                    <li>• Implement user feedback</li>
                    <li>• Share product updates</li>
                    <li>• Plan next marketing initiatives</li>
                    <li>• Nurture new leads</li>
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