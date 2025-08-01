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
  Reddit,
  Upvote,
  Award as TrophyIcon,
  MessageSquare,
  Link
} from 'lucide-react';

interface RedditPost {
  subreddit: string;
  title: string;
  content: string;
  type: 'text' | 'link';
  url?: string;
  flair?: string;
  tags: string[];
  launchTiming: string;
  engagementStrategy: string;
  successMetrics: string[];
  restrictions: string[];
}

interface CommentTemplate {
  type: 'welcome' | 'technical' | 'case_study' | 'offer';
  content: string;
  timing: string;
  priority: 'high' | 'medium' | 'low';
}

interface SubredditRules {
  subreddit: string;
  rules: string[];
  postingGuidelines: string[];
  bestTimeToPost: string;
  audience: string;
  strictness: 'strict' | 'moderate' | 'lenient';
}

export function RedditLaunch() {
  const [selectedSubreddit, setSelectedSubreddit] = useState<string>('seo');
  const [customPost, setCustomPost] = useState({
    title: '',
    content: '',
    url: '',
    type: 'text' as 'text' | 'link'
  });

  const redditPosts: RedditPost[] = [
    {
      subreddit: 'seo',
      title: 'I built an AI-powered SEO tool that helped beta users increase organic traffic by 40% - AMA and feedback welcome',
      content: `Hey r/SEO,

I've been working in SEO for over 10 years, and like many of you, I've been frustrated with tools that give generic recommendations without real context. So I built SEO AI Pro.

**What it does:**
SEO AI Pro uses AI to analyze your content in real-time, understand your competitive landscape, and provide specific, actionable recommendations to improve your search rankings.

**Key Features:**
- Real-time AI content analysis
- Competitive intelligence that actually works
- Automated keyword research and clustering
- Technical SEO audit with actionable fixes
- Semantic enrichment and LSI keyword suggestions

**Real Results from Beta Users:**
- Marketing agency: 67% increase in client traffic
- E-commerce store: 45% increase in organic revenue
- SaaS company: 180% improvement in keyword rankings
- Content creator: 52% growth in audience

**What makes it different:**
Instead of generic "add more keywords" advice, our AI understands your content context and your specific competitive situation. It tells you exactly what your competitors are doing to rank and how you can do it better.

**The Tech:**
- Custom NLP models for content understanding
- Real-time competitive analysis
- &lt;2 second response times
- Built with Next.js, Python, and TensorFlow

**Why I'm sharing this:**
I want to get feedback from the SEO community. What features would you find most valuable? What SEO challenges are you currently facing that I could help solve?

**Special for r/SEO:**
I'm offering free beta access to the first 50 people from this community who want to try it out. Just comment below and I'll send you an invite.

**AMA:**
Happy to answer any questions about:
- The technical implementation
- SEO strategy and methodology
- Business challenges of building SEO tools
- Anything else you're curious about

What do you think? What features would you like to see? What SEO challenges are you currently facing?`,
      type: 'text',
      tags: ['AI', 'Tools', 'Discussion', 'AMA'],
      launchTiming: '2 days after Product Hunt launch',
      engagementStrategy: 'Engage with every comment, provide value, be transparent about limitations',
      successMetrics: ['100+ upvotes', '50+ comments', '25+ beta signups', 'Positive sentiment'],
      restrictions: ['No direct links in post', 'Focus on value and education', 'Avoid overly promotional language']
    },
    {
      subreddit: 'SaaS',
      title: 'Launched SEO AI Pro - An AI-powered SaaS tool that helped beta users get 40% more organic traffic',
      content: `Hey r/SaaS,

I wanted to share SEO AI Pro, a SaaS tool I've been building for the past year. We just launched and I'd love to get feedback from this community.

**The Problem:**
Most SEO tools give generic recommendations that don't consider your specific competitive landscape or content context. As a result, marketers waste countless hours on optimizations that don't move the needle.

**Our Solution:**
SEO AI Pro uses AI to analyze your content in real-time and provide specific, actionable recommendations based on your actual competitive situation.

**Key Metrics:**
- 40% average increase in organic traffic for beta users
- 60% reduction in time spent on SEO optimization
- 3x improvement in keyword rankings
- $29/month starting price

**SaaS Business Model:**
- Freemium: Basic analysis for free
- Pro: $29/month for full features
- Teams: $99/month for collaboration features
- Enterprise: Custom pricing

**Tech Stack:**
- Frontend: Next.js 15, TypeScript, Tailwind
- Backend: Node.js, Python, PostgreSQL
- AI: Custom NLP models, TensorFlow
- Infrastructure: Kubernetes, Docker, Cloudflare

**Launch Strategy:**
- Product Hunt launch yesterday (top 5!)
- HN post today
- Targeted Reddit outreach
- Email marketing to waitlist

**Challenges Faced:**
1. **Building trust in a crowded market**: Focused on real results and transparency
2. **Technical complexity**: Real-time AI analysis at scale
3. **User education**: Teaching users to think differently about SEO
4. **Pricing strategy**: Balancing accessibility with value

**What I'd love feedback on:**
- Does the pricing model make sense?
- What features would make this indispensable to you?
- How would you improve the onboarding process?
- Any advice for scaling a B2B SaaS in the marketing tools space?

**Special Offer for r/SaaS:**
I'm offering 50% off the first 3 months for anyone from this community. Use code: SAAS50

**Ask me anything about:**
- Building and launching a SaaS
- SEO tool development
- AI/ML implementation
- Marketing and growth strategies
- Technical challenges and solutions

What do you think? Any advice or feedback would be greatly appreciated!`,
      type: 'text',
      tags: ['Showcase', 'Discussion', 'AMA'],
      launchTiming: '1 day after Product Hunt launch',
      engagementStrategy: 'Focus on business aspects, be transparent about metrics and challenges',
      successMetrics: ['50+ upvotes', '30+ comments', '15+ signups', 'Valuable feedback'],
      restrictions: ['Must show real metrics', 'Be transparent about challenges', 'Focus on SaaS business aspects']
    },
    {
      subreddit: 'Entrepreneur',
      title: 'From SEO frustration to SaaS launch: How I built an AI tool that gets 40% more organic traffic',
      content: `Hey r/Entrepreneur,

I wanted to share my journey from frustrated SEO professional to SaaS founder, and the lessons I learned along the way.

**The Backstory:**
After 10 years in digital marketing, I was tired of SEO tools that promised the world but delivered generic advice. I knew there had to be a better way to use AI for real SEO results.

**The Problem I Solved:**
Most businesses struggle with SEO because:
1. Generic recommendations don't work for specific situations
2. It's impossible to keep up with all ranking factors
3. Competitive analysis is time-consuming and often inaccurate
4. There's no clear ROI on SEO efforts

**The Solution: SEO AI Pro**
I built an AI-powered platform that:
- Analyzes content in real-time (&lt;2 seconds)
- Understands your specific competitive landscape
- Provides actionable, specific recommendations
- Tracks results and adjusts strategy automatically

**Business Model:**
- Freemium to lower barrier to entry
- $29/month for Pro features
- Focus on small to medium businesses
- Targeting marketers and agencies

**Launch Results (First Week):**
- Product Hunt: Top 5, 500+ upvotes
- Beta users: 2,000+
- Conversion rate: 8.2%
- MRR: $5,800
- Customer acquisition cost: $47

**Key Entrepreneurial Lessons:**

**1. Solve Real Problems, Not Cool Tech**
The biggest mistake I almost made was focusing on AI technology instead of customer pain points. The breakthrough came when I started talking to real users about their SEO frustrations.

**2. Build in Public**
Sharing the journey on Twitter and LinkedIn helped me:
- Get early feedback
- Build an audience before launch
- Find beta users
- Learn from other entrepreneurs

**3. Focus on One Metric**
In the beginning, I tried to optimize for everything. The breakthrough came when I focused on just one metric: "Increase organic traffic by 40%." Everything else became secondary.

**4. The Power of Constraints**
Having limited resources forced me to:
- Focus on the most important features
- Get creative with marketing
- Build a lean, efficient operation
- Learn to say no to distractions

**5. Community Over Advertising**
Instead of spending on ads, I invested in:
- Building relationships in SEO communities
- Providing value before asking for anything
- Being transparent about challenges and failures
- Helping others with their SEO problems

**Current Challenges:**
- Scaling customer support
- Balancing feature development with stability
- Educating the market about AI-powered SEO
- Managing cash flow while growing

**What I Need Help With:**
- Advice on scaling a B2B SaaS
- Marketing strategies beyond the initial launch
- Hiring and team building
- Investor relationships (if/when to raise funding)

**AMA:**
Happy to answer questions about:
- The technical challenges of building AI tools
- Marketing and growth strategies
- Bootstrapping vs. funding
- Product development and prioritization
- Work-life balance as a founder

**For Fellow Entrepreneurs:**
I'm offering free beta access to the first 20 entrepreneurs in this community who want to try it out. Comment below if you're interested!

What lessons have you learned on your entrepreneurial journey? What advice would you give someone just starting out?`,
      type: 'text',
      tags: ['Story', 'AMA', 'Lessons'],
      launchTiming: '3 days after Product Hunt launch',
      engagementStrategy: 'Focus on entrepreneurial journey, share real lessons and challenges',
      successMetrics: ['100+ upvotes', '50+ comments', '20+ beta signups', 'Valuable connections'],
      restrictions: ['Focus on entrepreneurial lessons', 'Be authentic about struggles', 'Provide real value']
    },
    {
      subreddit: 'webdev',
      title: 'Show HN: I built a real-time SEO analysis tool using Next.js 15, AI, and custom NLP models',
      content: `Hey r/webdev,

I wanted to share a technical project I've been working on: SEO AI Pro, a real-time SEO analysis tool built with modern web technologies.

**The Technical Challenge:**
Building a real-time SEO analysis tool that can process content and provide actionable recommendations in under 2 seconds, while handling thousands of concurrent users.

**Tech Stack:**
- **Frontend**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Backend**: Node.js with Express, Python for AI processing
- **Database**: PostgreSQL with pgvector for embeddings, Redis for caching
- **AI/ML**: Custom NLP models, TensorFlow, BERT for semantic understanding
- **Infrastructure**: Kubernetes, Docker, Cloudflare CDN

**Key Technical Features:**

**1. Real-time Content Analysis**
- Custom NLP pipeline that understands content quality and relevance
- Semantic analysis using sentence transformers
- Keyword density and placement optimization
- Readability scoring with actionable feedback

**2. Competitive Intelligence**
- Real-time competitor analysis using web scraping and APIs
- Machine learning models to predict ranking factors
- Gap analysis to identify content opportunities
- Performance benchmarking against top competitors

**3. Technical SEO Audit**
- Automated crawling and analysis
- Performance optimization recommendations
- Structured data validation
- Mobile-friendliness and Core Web Vitals

**4. Architecture Highlights:**

**Microservices Design:**
<pre>
Frontend (Next.js) -> API Gateway -> Services:
|- Content Analysis Service (Python)
|- Competitive Intelligence Service (Node.js)
|- User Management Service (Node.js)
|- Analytics Service (Python)
|- Notification Service (Node.js)
</pre>

**Real-time Processing:**
- WebSocket connections for live updates
- Message queues for async processing
- Stream processing for user analytics
- Event-driven architecture for scalability

**Performance Optimizations:**
- Database query optimization with indexing
- Redis caching for frequent requests
- CDN for static assets and API responses
- Horizontal scaling with Kubernetes

**AI/ML Implementation:**
- Custom training pipeline for NLP models
- Real-time inference with TensorFlow Serving
- Continuous model retraining based on user feedback
- A/B testing for model improvements

**Code Examples:**

**Real-time Analysis Endpoint:**
<pre>
app.post('/api/analyze', async (req, res) => {
  const { content, url } = req.body;
  
  // Real-time analysis pipeline
  const analysis = await analysisService.analyze(content);
  
  // Competitive intelligence
  const competition = await competitionService.analyze(url);
  
  // Generate recommendations
  const recommendations = await recommendationService.generate(
    analysis, competition
  );
  
  res.json({ analysis, competition, recommendations });
});
</pre>

**NLP Processing Pipeline:**
<pre>
class ContentAnalyzer:
    def __init__(self):
        self.bert_model = load_bert_model()
        self.keyword_extractor = KeywordExtractor()
        self.readability_scorer = ReadabilityScorer()
    
    async def analyze(self, content: str) -> Analysis:
        # Semantic analysis
        embeddings = self.bert_model.encode(content)
        
        # Keyword extraction
        keywords = self.keyword_extractor.extract(content)
        
        # Readability scoring
        readability = self.readability_scorer.score(content)
        
        # Content quality assessment
        quality = self.assess_quality(content, embeddings)
        
        return Analysis(
            embeddings=embeddings,
            keywords=keywords,
            readability=readability,
            quality=quality
        )
</pre>

**Performance Metrics:**
- Response time: &lt;2 seconds for analysis
- Concurrent users: 10,000+
- Uptime: 99.9%
- Error rate: &lt;0.1%

**Challenges Overcome:**

**1. Real-time AI Processing**
- Problem: Traditional AI models are slow
- Solution: Custom model optimization and caching
- Result: Reduced processing time from 30s to &lt;2s

**2. Scaling Competitive Analysis**
- Problem: Web scraping at scale is unreliable
- Solution: Hybrid approach with APIs and smart caching
- Result: Reliable competitor data with 95% accuracy

**3. User Experience**
- Problem: Complex SEO data is hard to understand
- Solution: AI-powered explanation generation
- Result: Users can understand and act on recommendations

**Open Source Contributions:**
We've open-sourced some components:
- NLP processing pipeline: github.com/seoaipro/nlp-pipeline
- Performance monitoring tools: github.com/seoaipro/monitoring
- SEO analysis algorithms: github.com/seoaipro/algorithms

**What I'd Love Feedback On:**
- Architecture decisions and potential improvements
- Performance optimization techniques
- Scaling strategies for AI applications
- User experience design for complex data

**For Developers:**
I'm offering free API access to the first 50 developers who want to build integrations or experiment with the technology.

**AMA:**
Happy to discuss:
- Technical architecture decisions
- AI/ML implementation challenges
- Performance optimization techniques
- Scaling web applications
- Open source contributions

What do you think of the technical approach? Any suggestions for improvement?`,
      type: 'text',
      tags: ['Show HN', 'Technical', 'Web Development'],
      launchTiming: '4 days after Product Hunt launch',
      engagementStrategy: 'Focus on technical details, share code examples, be open to feedback',
      successMetrics: ['150+ upvotes', '75+ comments', '30+ developer signups', 'GitHub stars'],
      restrictions: ['Focus on technical content', 'Provide real code examples', 'Be open about challenges']
    }
  ];

  const subredditRules: SubredditRules[] = [
    {
      subreddit: 'seo',
      rules: [
        'No self-promotion without providing value',
        'Posts must be related to SEO',
        'Be respectful and constructive',
        'No low-quality content',
        'Follow Reddit content policy'
      ],
      postingGuidelines: [
        'Focus on providing value to the community',
        'Share real results and case studies',
        'Be transparent about your connection to the product',
        'Engage authentically with comments',
        'Avoid overly promotional language'
      ],
      bestTimeToPost: 'Tuesday-Thursday, 10 AM - 2 PM EST',
      audience: 'SEO professionals, marketers, content creators',
      strictness: 'moderate'
    },
    {
      subreddit: 'SaaS',
      rules: [
        'No direct promotion without approval',
        'Must show real metrics and traction',
        'Be transparent about your role',
        'Provide value to the community',
        'Follow the 10% self-promotion rule'
      ],
      postingGuidelines: [
        'Share real business metrics and challenges',
        'Focus on lessons learned',
        'Be transparent about struggles and failures',
        'Provide value beyond just promoting',
        'Engage genuinely with feedback'
      ],
      bestTimeToPost: 'Monday-Wednesday, 9 AM - 11 AM EST',
      audience: 'SaaS founders, product managers, entrepreneurs',
      strictness: 'strict'
    },
    {
      subreddit: 'Entrepreneur',
      rules: [
        'No pure self-promotion',
        'Posts must provide value to entrepreneurs',
        'Be authentic and transparent',
        'No misleading claims',
        'Follow Reddit content policy'
      ],
      postingGuidelines: [
        'Share real entrepreneurial journey',
        'Focus on lessons and insights',
        'Be honest about challenges',
        'Provide actionable advice',
        'Engage with the community'
      ],
      bestTimeToPost: 'Tuesday-Thursday, 11 AM - 3 PM EST',
      audience: 'Entrepreneurs, founders, business owners',
      strictness: 'moderate'
    },
    {
      subreddit: 'webdev',
      rules: [
        'No low-quality posts',
        'Technical content must be accurate',
        'No self-promotion without substantial value',
        'Be respectful and constructive',
        'Follow programming subreddit guidelines'
      ],
      postingGuidelines: [
        'Share real technical challenges and solutions',
        'Provide code examples and implementation details',
        'Focus on educational value',
        'Be open about technical trade-offs',
        'Engage with technical feedback'
      ],
      bestTimeToPost: 'Monday-Friday, 10 AM - 4 PM EST',
      audience: 'Web developers, programmers, technical professionals',
      strictness: 'strict'
    }
  ];

  const commentTemplates: CommentTemplate[] = [
    {
      type: 'welcome',
      content: 'Thanks for the interest! I\'m happy to answer any questions you have about the tool, the technology, or SEO in general. What would you like to know more about?',
      timing: 'First few comments',
      priority: 'high'
    },
    {
      type: 'technical',
      content: 'Great technical question! The key challenge was making the AI analysis fast enough for real-time use. We optimized our models and used caching to get response times under 2 seconds. I\'d be happy to dive deeper into the technical implementation if you\'re interested.',
      timing: 'When technical questions arise',
      priority: 'high'
    },
    {
      type: 'case_study',
      content: 'That\'s a great question about real-world results. One of our beta users, a marketing agency, saw their client\'s organic traffic increase by 67% in 2 months. They were able to reduce the time spent on SEO optimization by about 60% while getting better results.',
      timing: 'When asking about results/effectiveness',
      priority: 'medium'
    },
    {
      type: 'offer',
      content: 'I\'d love to get your feedback! I\'m offering free beta access to the first few people from this community who want to try it out. Just let me know and I\'ll send you an invite.',
      timing: 'When showing genuine interest',
      priority: 'medium'
    }
  ];

  const selectedPost = redditPosts.find(post => post.subreddit === selectedSubreddit);
  const selectedRules = subredditRules.find(rules => rules.subreddit === selectedSubreddit);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Reddit Launch Strategy</h2>
        <p className="text-muted-foreground">
          Tailored launch posts for relevant subreddits
        </p>
      </div>

      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="posts">Reddit Posts</TabsTrigger>
          <TabsTrigger value="rules">Subreddit Rules</TabsTrigger>
          <TabsTrigger value="strategy">Engagement Strategy</TabsTrigger>
          <TabsTrigger value="timeline">Launch Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-6">
          {/* Subreddit Selector */}
          <div className="flex flex-wrap gap-2">
            {redditPosts.map((post) => (
              <Button
                key={post.subreddit}
                variant={selectedSubreddit === post.subreddit ? 'default' : 'outline'}
                onClick={() => setSelectedSubreddit(post.subreddit)}
                className="flex items-center space-x-2"
              >
                <Reddit className="w-4 h-4" />
                <span>r/{post.subreddit}</span>
                <Badge variant="secondary">{post.type}</Badge>
              </Button>
            ))}
          </div>

          {/* Post Preview */}
          {selectedPost && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">r/{selectedPost.subreddit} Post</CardTitle>
                    <CardDescription>
                      Launch timing: {selectedPost.launchTiming}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{selectedPost.type}</Badge>
                    {selectedPost.flair && <Badge variant="secondary">{selectedPost.flair}</Badge>}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Post Title */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Title</label>
                    <Input 
                      value={selectedPost.title} 
                      onChange={(e) => {
                        const updatedPosts = redditPosts.map(post => 
                          post.subreddit === selectedSubreddit 
                            ? { ...post, title: e.target.value }
                            : post
                        );
                        // In a real implementation, you would update state
                      }}
                      placeholder="Post title"
                    />
                  </div>

                  {/* Post Content */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Content</label>
                    <Textarea 
                      value={selectedPost.content} 
                      onChange={(e) => {
                        const updatedPosts = redditPosts.map(post => 
                          post.subreddit === selectedSubreddit 
                            ? { ...post, content: e.target.value }
                            : post
                        );
                        // In a real implementation, you would update state
                      }}
                      rows={20}
                      placeholder="Post content"
                      className="font-mono text-sm"
                    />
                  </div>

                  {/* Tags */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Tags</label>
                    <div className="flex flex-wrap gap-2">
                      {selectedPost.tags.map((tag, index) => (
                        <Badge key={index} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Success Metrics */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Success Metrics</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {selectedPost.successMetrics.map((metric, index) => (
                        <div key={index} className="text-center p-2 border rounded">
                          <div className="text-sm font-medium">{metric}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Restrictions */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Important Restrictions</label>
                    <div className="space-y-1">
                      {selectedPost.restrictions.map((restriction, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>{restriction}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <Button onClick={() => copyToClipboard(selectedPost.title)}>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy Title
                    </Button>
                    <Button variant="outline" onClick={() => copyToClipboard(selectedPost.content)}>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy Content
                    </Button>
                    <Button variant="outline">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Preview on Reddit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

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

        <TabsContent value="rules" className="space-y-6">
          {/* Subreddit Rules Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subredditRules.map((rules) => (
              <Card key={rules.subreddit}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">r/{rules.subreddit}</CardTitle>
                    <Badge variant={
                      rules.strictness === 'strict' ? 'destructive' :
                      rules.strictness === 'moderate' ? 'default' : 'secondary'
                    }>
                      {rules.strictness}
                    </Badge>
                  </div>
                  <CardDescription>
                    Best time to post: {rules.bestTimeToPost}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-sm mb-2">Key Rules</h4>
                      <div className="space-y-1">
                        {rules.rules.slice(0, 3).map((rule, index) => (
                          <div key={index} className="text-xs text-muted-foreground flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                            <span>{rule}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-2">Posting Guidelines</h4>
                      <div className="space-y-1">
                        {rules.postingGuidelines.slice(0, 2).map((guideline, index) => (
                          <div key={index} className="text-xs text-muted-foreground flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                            <span>{guideline}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-2">Audience</h4>
                      <p className="text-xs text-muted-foreground">{rules.audience}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detailed Rules */}
          {selectedRules && (
            <Card>
              <CardHeader>
                <CardTitle>r/{selectedRules.subreddit} Detailed Rules</CardTitle>
                <CardDescription>Complete rules and guidelines for posting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Rules</h4>
                    <div className="space-y-2">
                      {selectedRules.rules.map((rule, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                          <span className="text-sm">{rule}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Posting Guidelines</h4>
                    <div className="space-y-2">
                      {selectedRules.postingGuidelines.map((guideline, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <span className="text-sm">{guideline}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="strategy" className="space-y-6">
          {/* Engagement Strategy */}
          <Card>
            <CardHeader>
              <CardTitle>Reddit Engagement Strategy</CardTitle>
              <CardDescription>How to engage effectively with Reddit communities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Pre-Launch Preparation</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-sm mb-2">Do's</h5>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>- Participate in communities for weeks before</li>
                        <li>- Understand the culture and norms</li>
                        <li>- Build karma and reputation</li>
                        <li>- Identify key community members</li>
                        <li>- Study successful posts in your niche</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-sm mb-2">Don'ts</h5>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>- Don't create accounts just for promotion</li>
                        <li>- Don't ignore community rules</li>
                        <li>- Don't be overly promotional</li>
                        <li>- Don't spam multiple subreddits</li>
                        <li>- Don't use clickbait titles</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Launch Day Engagement</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-bold text-sm">1</span>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm">Post at Optimal Time</h5>
                        <p className="text-sm text-muted-foreground">Each subreddit has optimal posting times - research and follow them</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-bold text-sm">2</span>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm">Engage Immediately</h5>
                        <p className="text-sm text-muted-foreground">Respond to the first comments within 5-10 minutes</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-bold text-sm">3</span>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm">Be Authentic and Helpful</h5>
                        <p className="text-sm text-muted-foreground">Focus on providing value rather than promoting</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-bold text-sm">4</span>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm">Monitor and Adapt</h5>
                        <p className="text-sm text-muted-foreground">Watch comment sentiment and adjust your approach</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Comment Response Strategy</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-sm mb-2">Positive Comments</h5>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>- Thank them genuinely</li>
                        <li>- Ask follow-up questions</li>
                        <li>- Share additional value</li>
                        <li>- Build relationships</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-sm mb-2">Critical Comments</h5>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>- Acknowledge their perspective</li>
                        <li>- Address concerns professionally</li>
                        <li>- Be transparent about limitations</li>
                        <li>- Focus on solutions</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Risk Management */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Management</CardTitle>
              <CardDescription>How to handle potential issues and negative feedback</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    risk: 'Post gets removed by moderators',
                    strategy: 'Review rules carefully, be transparent, appeal professionally if removed unfairly'
                  },
                  {
                    risk: 'Negative comments about self-promotion',
                    strategy: 'Acknowledge the concern, focus on value provided, be transparent about intentions'
                  },
                  {
                    risk: 'Technical criticism of your product',
                    strategy: 'Thank them for feedback, address concerns honestly, show willingness to improve'
                  },
                  {
                    risk: 'Accusations of spam or astroturfing',
                    strategy: 'Be transparent about your affiliation, provide genuine value, engage authentically'
                  },
                  {
                    risk: 'Low engagement or no upvotes',
                    strategy: 'Engage with every comment, share additional value, consider timing improvements'
                  }
                ].map((item, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h4 className="font-medium text-sm mb-1">{item.risk}</h4>
                    <p className="text-sm text-muted-foreground">{item.strategy}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-6">
          {/* Launch Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Reddit Launch Timeline</CardTitle>
              <CardDescription>Coordinated launch schedule across all subreddits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    time: 'T-2 Weeks',
                    action: 'Community Research',
                    details: 'Study each subreddit, understand culture, identify key members, build karma'
                  },
                  {
                    time: 'T-1 Week',
                    action: 'Content Preparation',
                    details: 'Write and refine posts, prepare comment templates, create supporting assets'
                  },
                  {
                    time: 'T-3 Days',
                    action: 'Final Preparation',
                    details: 'Test posts in private, prepare team for engagement, set up monitoring'
                  },
                  {
                    time: 'Day 1 - Product Hunt',
                    action: 'Product Hunt Launch',
                    details: 'Launch on Product Hunt, monitor engagement, prepare for Reddit posts'
                  },
                  {
                    time: 'Day 2 - r/SaaS',
                    action: 'SaaS Community Post',
                    details: 'Post in r/SaaS, focus on business metrics and SaaS-specific challenges'
                  },
                  {
                    time: 'Day 3 - r/SEO',
                    action: 'SEO Community Post',
                    details: 'Post in r/SEO, focus on SEO results and value proposition'
                  },
                  {
                    time: 'Day 4 - r/Entrepreneur',
                    action: 'Entrepreneur Community Post',
                    details: 'Post in r/Entrepreneur, share journey and lessons learned'
                  },
                  {
                    time: 'Day 5 - r/webdev',
                    action: 'Webdev Community Post',
                    details: 'Post in r/webdev, share technical implementation and code examples'
                  },
                  {
                    time: 'Day 6-14',
                    action: 'Follow-up Engagement',
                    details: 'Continue engaging with comments, share updates, nurture relationships'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-16 text-sm font-medium text-muted-foreground">{item.time}</div>
                    <div className="flex-1">
                      <div className="font-medium">{item.action}</div>
                      <p className="text-sm text-muted-foreground">{item.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Success Metrics Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>Success Metrics Tracking</CardTitle>
              <CardDescription>What to measure and how to track Reddit launch performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Immediate Metrics (24h)</h4>
                  <div className="space-y-2">
                    {[
                      { metric: 'Upvotes', target: '50-200 per post' },
                      { metric: 'Comments', target: '20-100 per post' },
                      { metric: 'Engagement Rate', target: '5-10%' },
                      { metric: 'Sentiment Score', target: 'Mostly positive' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span>{item.metric}</span>
                        <Badge variant="outline">{item.target}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Long-term Metrics (1 week)</h4>
                  <div className="space-y-2">
                    {[
                      { metric: 'Website Traffic', target: '1000-5000 visitors' },
                      { metric: 'Sign-up Conversion', target: '5-15%' },
                      { metric: 'Community Growth', target: '50-200 new followers' },
                      { metric: 'Brand Mentions', target: '20-50 mentions' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span>{item.metric}</span>
                        <Badge variant="outline">{item.target}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}