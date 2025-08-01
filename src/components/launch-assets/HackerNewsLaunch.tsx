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
  BarChart3,
  Code,
  Github,
  Globe,
  Database,
  Brain,
  Cpu
} from 'lucide-react';

interface HackerNewsPost {
  title: string;
  url: string;
  text: string;
  tags: string[];
  launchDate: string;
  launchTime: string;
  author: string;
}

interface CommentTemplate {
  type: 'technical' | 'ama' | 'feedback' | 'update';
  content: string;
  timing: string;
  priority: 'high' | 'medium' | 'low';
}

interface TechnicalDetail {
  category: string;
  details: string[];
  complexity: 'simple' | 'medium' | 'advanced';
}

export function HackerNewsLaunch() {
  const [post, setPost] = useState<HackerNewsPost>({
    title: 'Show HN: SEO AI Pro – AI-powered SEO optimization with real-time analysis',
    url: 'https://seoaipro.com',
    text: `Hey HN,

I've been working on SEO AI Pro for the past year, and I'm excited to finally share it with you all.

SEO AI Pro is an AI-powered platform that helps businesses improve their search engine rankings through real-time analysis and actionable recommendations. As someone who has spent years in digital marketing, I was frustrated with existing SEO tools that provide generic recommendations without real context.

What makes SEO AI Pro different:

**Real-time AI Analysis**
Instead of generic SEO audits, our AI analyzes your content in real-time, understands your competitive landscape, and provides specific, actionable recommendations. The system uses advanced NLP and machine learning to understand content context and user intent.

**Technical Architecture**
- Built with Next.js 15 and TypeScript
- Uses custom AI models for content analysis
- Real-time processing with <2 second response times
- Scalable microservices architecture
- PostgreSQL with vector search for semantic analysis
- Redis caching for performance optimization

**Key Technical Features:**
1. **Content Analysis Engine**: Custom NLP models that understand content quality, relevance, and SEO potential
2. **Competitive Intelligence**: Real-time analysis of competitor strategies and performance
3. **Keyword Research**: AI-powered keyword clustering and opportunity identification
4. **Technical SEO**: Automated detection and fixing of technical SEO issues
5. **Semantic Enrichment**: LSI keyword and entity recognition for better content optimization

**Performance Metrics**
- Average 40% increase in organic traffic for beta users
- 60% reduction in time spent on SEO optimization
- 3x improvement in keyword rankings
- <2 second response times for analysis
- 99.9% uptime during beta testing

**Open Source Components**
We believe in giving back to the community. Some of our core components are open source:
- SEO analysis algorithms: github.com/seoaipro/algorithms
- NLP processing pipeline: github.com/seoaipro/nlp-pipeline
- Performance monitoring tools: github.com/seoaipro/monitoring

**What's Next**
We're working on:
- Mobile apps for iOS and Android
- Advanced API for developers
- Team collaboration features
- Integration with popular CMS platforms
- Enhanced AI models for better accuracy

**Launch Special**
For the HN community, we're offering:
- Free beta access for the first 100 users (code: HNLAUNCH100)
- 50% off first 3 months for everyone else (code: HN50)
- Priority support for all HN users

I'd love to get your feedback, answer any technical questions, or hear about your SEO challenges. What do you think about the approach? Any technical questions about the implementation?

Happy to do an AMA in the comments!`,
    tags: ['showhn', 'seo', 'ai', 'machinelearning', 'startup', 'webdev'],
    launchDate: '2024-03-02',
    launchTime: '10:00 EST',
    author: 'your_username'
  });

  const commentTemplates: CommentTemplate[] = [
    {
      type: 'technical',
      content: 'Great question about our AI architecture! We use a combination of transformer models for content understanding and custom algorithms for SEO-specific analysis. The real challenge was making it fast enough for real-time use - we optimized it down to <2 seconds response time. Would love to dive deeper into the technical details if you\'re interested!',
      timing: 'When technical questions arise',
      priority: 'high'
    },
    {
      type: 'ama',
      content: 'Happy to do a quick AMA! I\'ve been in SEO for 10+ years and built this because I was tired of tools that don\'t actually help. Ask me anything about SEO, AI, building startups, or the technical challenges we faced!',
      timing: '1 hour after post',
      priority: 'high'
    },
    {
      type: 'feedback',
      content: 'This is exactly the kind of feedback we need! We\'re actually working on improving the keyword clustering algorithm based on similar suggestions. Would you be open to a quick chat to understand your use case better?',
      timing: 'When constructive feedback is given',
      priority: 'medium'
    },
    {
      type: 'update',
      content: 'Quick update: We\'ve had an amazing response from the HN community! 50+ beta users signed up in the first hour. The feedback has been incredibly valuable - we\'re already prioritizing several suggestions for our next sprint. Thank you all!',
      timing: '2 hours after post',
      priority: 'medium'
    }
  ];

  const technicalDetails: TechnicalDetail[] = [
    {
      category: 'AI Models',
      details: [
        'Custom NLP models for content analysis',
        'BERT-based semantic understanding',
        'Custom keyword clustering algorithms',
        'Real-time content scoring system'
      ],
      complexity: 'advanced'
    },
    {
      category: 'Architecture',
      details: [
        'Next.js 15 with App Router',
        'TypeScript for type safety',
        'Microservices with API Gateway',
        'PostgreSQL with pgvector for embeddings',
        'Redis for caching and session management'
      ],
      complexity: 'medium'
    },
    {
      category: 'Performance',
      details: [
        '<2 second response times',
        '99.9% uptime during beta',
        'Horizontal scaling with Kubernetes',
        'CDN for static assets',
        'Database query optimization'
      ],
      complexity: 'medium'
    },
    {
      category: 'Data Processing',
      details: [
        'Real-time content analysis pipeline',
        'Batch processing for competitive intelligence',
        'Stream processing for user analytics',
        'ETL pipelines for data aggregation'
      ],
      complexity: 'advanced'
    }
  ];

  const engagementStrategy = [
    {
      time: 'Pre-Launch (1 week before)',
      action: 'Build anticipation',
      details: 'Share technical insights on relevant threads, build relationships'
    },
    {
      time: 'Launch Day (10:00 EST)',
      action: 'Post goes live',
      details: 'Engage immediately with every comment, be transparent and authentic'
    },
    {
      time: 'First Hour',
      action: 'Rapid engagement',
      details: 'Respond to technical questions, share insights, be helpful'
    },
    {
      time: 'First 24 Hours',
      action: 'Maintain momentum',
      details: 'Share updates, answer questions, engage in discussions'
    },
    {
      time: 'Post-Launch',
      action: 'Follow up',
      details: 'Share results, implement feedback, build relationships'
    }
  ];

  const successMetrics = [
    { metric: 'Upvotes', target: '200+', current: 0 },
    { metric: 'Comments', target: '100+', current: 0 },
    { metric: 'Beta Signups', target: '100+', current: 0 },
    { metric: 'GitHub Stars', target: '50+', current: 0 },
    { metric: 'Website Traffic', target: '10K+', current: 0 }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Hacker News Launch</h2>
        <p className="text-muted-foreground">
          Technical launch preparation for Hacker News community
        </p>
      </div>

      <Tabs defaultValue="post" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="post">Post Content</TabsTrigger>
          <TabsTrigger value="technical">Technical Details</TabsTrigger>
          <TabsTrigger value="strategy">Engagement Strategy</TabsTrigger>
          <TabsTrigger value="metrics">Success Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="post" className="space-y-6">
          {/* Post Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Hacker News Post Preview</CardTitle>
              <CardDescription>How your post will appear on Hacker News</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-orange-500 font-bold">1.</span>
                    <a href={post.url} className="text-blue-600 hover:underline font-medium">
                      {post.title}
                    </a>
                    <span className="text-sm text-muted-foreground">
                      ({new URL(post.url).hostname})
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground ml-6">
                    {post.points} points by {post.author} {post.timeAgo} | {post.commentCount} comments
                  </div>
                </div>
                
                <div className="bg-muted p-4 rounded-lg">
                  <div className="text-sm font-medium mb-2">Post Text:</div>
                  <div className="text-sm whitespace-pre-line font-mono">
                    {post.text}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Post Editor */}
          <Card>
            <CardHeader>
              <CardTitle>Post Editor</CardTitle>
              <CardDescription>Customize your Hacker News post</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Title</label>
                <Input 
                  value={post.title} 
                  onChange={(e) => setPost({...post, title: e.target.value})}
                  placeholder="Show HN: Your Project Name"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Start with "Show HN:" for project posts
                </p>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">URL</label>
                <Input 
                  value={post.url} 
                  onChange={(e) => setPost({...post, url: e.target.value})}
                  placeholder="https://yourproject.com"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Post Text</label>
                <Textarea 
                  value={post.text} 
                  onChange={(e) => setPost({...post, text: e.target.value})}
                  rows={20}
                  placeholder="Tell the HN community about your project..."
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Be authentic, focus on technical details, and avoid overly promotional language
                </p>
              </div>

              <div className="flex space-x-2">
                <Button onClick={() => copyToClipboard(post.title)}>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy Title
                </Button>
                <Button variant="outline" onClick={() => copyToClipboard(post.text)}>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy Text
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

        <TabsContent value="technical" className="space-y-6">
          {/* Technical Details */}
          <Card>
            <CardHeader>
              <CardTitle>Technical Deep Dive</CardTitle>
              <CardDescription>Detailed technical information for the HN audience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {technicalDetails.map((detail, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{detail.category}</h3>
                      <Badge variant={
                        detail.complexity === 'advanced' ? 'destructive' :
                        detail.complexity === 'medium' ? 'default' : 'secondary'
                      }>
                        {detail.complexity}
                      </Badge>
                    </div>
                    <ul className="space-y-1">
                      {detail.details.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center space-x-2">
                          <Code className="w-3 h-3" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Architecture Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Architecture Overview</CardTitle>
              <CardDescription>High-level system architecture</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-medium">Frontend</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Next.js 15 with App Router</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>TypeScript for type safety</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Tailwind CSS for styling</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Real-time updates with WebSocket</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">Backend</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Node.js with Express</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Python for AI processing</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>PostgreSQL with pgvector</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Redis for caching</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">AI/ML Stack</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>BERT for NLP understanding</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Custom clustering algorithms</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>TensorFlow for model serving</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Real-time inference pipeline</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">Infrastructure</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Kubernetes for orchestration</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Docker for containerization</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Cloudflare for CDN</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Monitoring with Prometheus</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Benchmarks */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Benchmarks</CardTitle>
              <CardDescription>Technical performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-medium">Response Times</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Content Analysis</span>
                      <span className="font-mono">&lt; 2s</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Keyword Research</span>
                      <span className="font-mono">&lt; 1s</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Competitor Analysis</span>
                      <span className="font-mono">&lt; 3s</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Technical Audit</span>
                      <span className="font-mono">&lt; 5s</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium">Scalability</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Concurrent Users</span>
                      <span className="font-mono">10K+</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Daily Analyses</span>
                      <span className="font-mono">100K+</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Data Processed</span>
                      <span className="font-mono">1TB+/day</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>API Requests</span>
                      <span className="font-mono">1M+/day</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="strategy" className="space-y-6">
          {/* Engagement Strategy */}
          <Card>
            <CardHeader>
              <CardTitle>Engagement Strategy</CardTitle>
              <CardDescription>How to engage with the HN community effectively</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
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

          {/* HN Community Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle>HN Community Guidelines</CardTitle>
              <CardDescription>Best practices for engaging with Hacker News</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Do's</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Be authentic and transparent</li>
                    <li>• Focus on technical details</li>
                    <li>• Respond to every comment</li>
                    <li>• Be humble and open to feedback</li>
                    <li>• Share your learning journey</li>
                    <li>• Be helpful and generous</li>
                    <li>• Admit when you don't know something</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Don'ts</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Don't be overly promotional</li>
                    <li>• Don't use marketing language</li>
                    <li>• Don't ignore critical feedback</li>
                    <li>• Don't ask for upvotes</li>
                    <li>• Don't be defensive</li>
                    <li>• Don't spam multiple threads</li>
                    <li>• Don't disappear after launch</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Comment Response Strategy */}
          <Card>
            <CardHeader>
              <CardTitle>Comment Response Strategy</CardTitle>
              <CardDescription>How to handle different types of comments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    type: 'Technical Questions',
                    strategy: 'Provide detailed, honest answers. Share implementation details and trade-offs.',
                    example: 'Great question! We use a combination of BERT and custom algorithms...'
                  },
                  {
                    type: 'Critical Feedback',
                    strategy: 'Acknowledge the feedback, thank them, and explain how you\'ll address it.',
                    example: 'You\'re absolutely right about that limitation. We\'re actually working on...'
                  },
                  {
                    type: 'Feature Requests',
                    strategy: 'Note the request, explain if/when it might be implemented, ask for more details.',
                    example: 'That\'s a great suggestion! We\'ve had similar requests. Could you tell us more about...'
                  },
                  {
                    type: 'Competitor Comparisons',
                    strategy: 'Be respectful of competitors, focus on your unique approach and value proposition.',
                    example: 'They\'re a great team! Our approach differs in that we focus on...'
                  },
                  {
                    type: 'Pricing Questions',
                    strategy: 'Be transparent about pricing, explain the value, and mention any special offers.',
                    example: 'We charge $29/month for the basic plan. For HN users, we\'re offering...'
                  }
                ].map((item, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h4 className="font-medium mb-2">{item.type}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{item.strategy}</p>
                    <div className="bg-muted p-2 rounded text-xs font-mono">
                      {item.example}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="metrics" className="space-y-6">
          {/* Success Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Success Metrics</CardTitle>
              <CardDescription>Key performance indicators for HN launch</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {successMetrics.map((metric, index) => (
                  <div key={index} className="text-center p-4 border rounded-lg">
                    <div className="text-3xl font-bold text-primary">{metric.target}</div>
                    <div className="text-sm text-muted-foreground">{metric.metric}</div>
                    {metric.current > 0 && (
                      <div className="text-xs text-green-600 mt-1">
                        Current: {metric.current}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tracking Dashboard */}
          <Card>
            <CardHeader>
              <CardTitle>Real-time Tracking</CardTitle>
              <CardDescription>Monitor your HN launch performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">0</div>
                    <div className="text-sm text-muted-foreground">Current Rank</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">0</div>
                    <div className="text-sm text-muted-foreground">Upvotes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">0</div>
                    <div className="text-sm text-muted-foreground">Comments</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">0</div>
                    <div className="text-sm text-muted-foreground">Signups</div>
                  </div>
                </div>
                
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Tracking Tools</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <ExternalLink className="w-4 h-4" />
                      <span>Hacker News API for real-time data</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <BarChart3 className="w-4 h-4" />
                      <span>Google Analytics for traffic tracking</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Database className="w-4 h-4" />
                      <span>Custom dashboard for metrics</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Post-Launch Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>Post-Launch Analysis</CardTitle>
              <CardDescription>What to measure and optimize after launch</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Immediate Metrics (24h)</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Final upvote count and ranking</li>
                    <li>• Number and quality of comments</li>
                    <li>• Traffic spike analysis</li>
                    <li>• Signup conversion rate</li>
                    <li>• Social media mentions</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Long-term Metrics (1 week)</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Sustained traffic increase</li>
                    <li>• User retention rates</li>
                    <li>• Feature adoption patterns</li>
                    <li>• Customer acquisition cost</li>
                    <li>• Brand sentiment analysis</li>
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