'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
  Mail,
  Send,
  Clock,
  Users2,
  Activity,
  DollarSign,
  ArrowRight,
  Play,
  Pause,
  Settings,
  Save
} from 'lucide-react';

interface EmailSequence {
  id: string;
  name: string;
  description: string;
  trigger: string;
  audience: string;
  emails: Email[];
  metrics: SequenceMetrics;
  status: 'draft' | 'active' | 'paused' | 'completed';
}

interface Email {
  id: string;
  name: string;
  subject: string;
  content: string;
  timing: string;
  type: 'welcome' | 'activation' | 'follow-up' | 'promotion' | 'feedback';
  priority: 'high' | 'medium' | 'low';
  status: 'draft' | 'ready' | 'sent';
  metrics: EmailMetrics;
}

interface SequenceMetrics {
  totalSent: number;
  openRate: number;
  clickRate: number;
  conversionRate: number;
  unsubscribeRate: number;
}

interface EmailMetrics {
  sent: number;
  opened: number;
  clicked: number;
  converted: number;
  bounced: number;
  unsubscribed: number;
}

interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  conditions: string[];
  actions: string[];
  status: 'active' | 'paused' | 'draft';
}

export function EmailCampaignManager() {
  const [selectedSequence, setSelectedSequence] = useState<string>('launch-sequence');
  const [customEmail, setCustomEmail] = useState({
    subject: '',
    content: '',
    timing: '',
    type: 'welcome' as 'welcome' | 'activation' | 'follow-up' | 'promotion' | 'feedback'
  });

  const emailSequences: EmailSequence[] = [
    {
      id: 'launch-sequence',
      name: 'Product Launch Sequence',
      description: 'Comprehensive email sequence for product launch and user activation',
      trigger: 'User signup or product launch',
      audience: 'All users and waitlist',
      status: 'active',
      metrics: {
        totalSent: 15420,
        openRate: 45.2,
        clickRate: 12.8,
        conversionRate: 8.4,
        unsubscribeRate: 1.2
      },
      emails: [
        {
          id: 'launch-1',
          name: 'Launch Announcement',
          subject: '🚀 SEO AI Pro is LIVE! Transform your SEO strategy with AI power',
          content: `Hi {{name}},

The moment we've all been waiting for has arrived! SEO AI Pro is now officially LIVE and ready to revolutionize your SEO strategy.

🎉 **Launch Special Offer**: Get 50% off your first 3 months with code LAUNCH50

**What Makes SEO AI Pro Different:**
• Real-time AI analysis that understands your content
• Competitive intelligence that actually works
• Automated keyword research and clustering
• Technical SEO audits with actionable fixes
• Semantic enrichment for better content optimization

**Real Results from Beta Users:**
• Marketing agencies: 67% increase in client traffic
• E-commerce stores: 45% increase in organic revenue
• SaaS companies: 180% improvement in keyword rankings
• Content creators: 52% growth in audience

**What's Included:**
• Unlimited SEO analyses
• Competitive intelligence reports
• Keyword research and clustering
• Technical SEO audits
• Priority support
• Regular feature updates

**Ready to Transform Your SEO?**
{{cta_button}}

Your referral code: {{referral_code}}
Share with friends and get rewarded!

We can't wait to help you achieve SEO success!

Best regards,
The SEO AI Pro Team`,
          timing: 'Immediate',
          type: 'promotion',
          priority: 'high',
          status: 'ready',
          metrics: {
            sent: 5420,
            opened: 2840,
            clicked: 680,
            converted: 420,
            bounced: 45,
            unsubscribed: 12
          }
        },
        {
          id: 'launch-2',
          name: 'Feature Deep Dive',
          subject: '🔍 Deep Dive: How our AI analyzes your content in real-time',
          content: `Hi {{name},

Ever wondered how SEO AI Pro delivers such accurate recommendations in under 2 seconds? Let's take you behind the scenes!

**The Magic Behind the Scenes:**

**1. Advanced NLP Processing**
Our custom AI models don't just count keywords - they understand:
• Content context and user intent
• Semantic relationships between topics
• Readability and engagement factors
• Competitive positioning

**2. Real-time Competitive Analysis**
While other tools show you generic competitor data, we:
• Analyze your top 10 competitors in real-time
• Identify their ranking strategies
• Find content gaps you can exploit
• Track their performance changes

**3. Actionable Recommendations**
No more vague "improve your content" advice. We tell you exactly:
• What to add or remove from your content
• Where to place keywords for maximum impact
• How to structure your content better
• Which technical issues to fix first

**4. Continuous Learning**
Our system gets smarter every day:
• Learns from user feedback
• Adapts to algorithm changes
• Incorporates new ranking factors
• Improves recommendation accuracy

**Real User Results:**
"I was skeptical about AI SEO tools, but SEO AI Pro gave me specific recommendations that increased my traffic by 67% in just 2 months." - Sarah, Marketing Agency

Try it yourself: {{cta_button}}

Have questions about how it works? Reply to this email - I'd love to explain!

Best regards,
The SEO AI Pro Team`,
          timing: '2 days after first email',
          type: 'activation',
          priority: 'high',
          status: 'ready',
          metrics: {
            sent: 4800,
            opened: 2160,
            clicked: 540,
            converted: 320,
            bounced: 38,
            unsubscribed: 8
          }
        },
        {
          id: 'launch-3',
          name: 'Success Stories',
          subject: '📈 See how others are 3X-ing their SEO results with AI',
          content: `Hi {{name},

Want to see what's possible with SEO AI Pro? Here are some incredible success stories from our users:

**Case Study 1: Marketing Agency**
• **Challenge**: Client struggling to rank for competitive keywords
• **Solution**: Used SEO AI Pro's competitive intelligence to find content gaps
• **Results**: 67% increase in organic traffic, 3 new clients acquired
• **Timeframe**: 2 months

**Case Study 2: E-commerce Store**
• **Challenge**: Low organic traffic despite great products
• **Solution**: Optimized product descriptions and category pages with AI
• **Results**: 45% increase in organic revenue, 28% higher conversion rate
• **Timeframe**: 3 months

**Case Study 3: SaaS Company**
• **Challenge**: Couldn't rank for core product keywords
• **Solution**: Used semantic enrichment and technical SEO recommendations
• **Results**: 180% improvement in keyword rankings, #1 positions for 5 key terms
• **Timeframe**: 4 months

**Case Study 4: Content Creator**
• **Challenge**: Growing audience but low search visibility
• **Solution**: Optimized content strategy with AI-powered keyword research
• **Results**: 52% growth in audience, 3x more search traffic
• **Timeframe**: 6 weeks

**What They All Had in Common:**
• They took action on the AI recommendations
• They consistently used the platform
• They focused on quality content
• They tracked their results

**Ready to Write Your Success Story?**
{{cta_button}}

Don't have time to implement everything yourself? Our team can help! Reply to this email for a free strategy session.

Best regards,
The SEO AI Pro Team`,
          timing: '4 days after second email',
          type: 'follow-up',
          priority: 'medium',
          status: 'ready',
          metrics: {
            sent: 4200,
            opened: 1680,
            clicked: 380,
            converted: 180,
            bounced: 32,
            unsubscribed: 6
          }
        },
        {
          id: 'launch-4',
          name: 'Final Chance - Launch Offer',
          subject: '⏰ Last Chance: 50% off SEO AI Pro ends in 48 hours',
          content: `Hi {{name}},

This is your final reminder that our launch special offer is ending soon!

**50% OFF Your First 3 Months**
Use code: LAUNCH50
Expires in 48 hours

**Why Users Love SEO AI Pro:**
• "Saved me 10 hours per week on SEO work" - Marketing Manager
• "Finally getting real results from my SEO efforts" - Business Owner
• "The AI recommendations are spot-on every time" - SEO Professional

**What You Get:**
• Unlimited AI-powered SEO analyses
• Real-time competitive intelligence
• Automated keyword research and clustering
• Technical SEO audits with actionable fixes
• Priority customer support
• Regular feature updates and improvements

**Don't Miss Out:**
Regular price: $29/month
Launch price: $14.50/month
You save: $43.50 over 3 months

{{cta_button}}

**Still Have Questions?**
• Is there a contract? No, cancel anytime
• What if I don't see results? We offer a 30-day money-back guarantee
• Can I get help? Yes, priority support is included
• Is it easy to use? Yes, designed for marketers, not just tech experts

This is your last chance to get SEO AI Pro at 50% off. After 48 hours, the price returns to $29/month.

Don't let this opportunity pass you by!

{{cta_button}}

Best regards,
The SEO AI Pro Team`,
          timing: '6 days after third email',
          type: 'promotion',
          priority: 'high',
          status: 'ready',
          metrics: {
            sent: 1000,
            opened: 520,
            clicked: 180,
            converted: 120,
            bounced: 8,
            unsubscribed: 4
          }
        }
      ]
    },
    {
      id: 'activation-sequence',
      name: 'User Activation Sequence',
      description: 'Sequence to activate new users and drive first analysis',
      trigger: 'New user signup',
      audience: 'New users',
      status: 'active',
      metrics: {
        totalSent: 3240,
        openRate: 62.8,
        clickRate: 28.4,
        conversionRate: 18.2,
        unsubscribeRate: 0.8
      },
      emails: [
        {
          id: 'activation-1',
          name: 'Welcome to SEO AI Pro',
          subject: 'Welcome to SEO AI Pro! Let\'s get you started 🚀',
          content: `Hi {{name}},

Welcome to SEO AI Pro! We're excited to help you transform your SEO strategy with the power of AI.

**What's Next?**
Your account is ready to go! Here's how to get started:

**Step 1: Add Your Website**
• Enter your website URL
• Connect your Google Analytics (optional)
• Set up your first project

**Step 2: Run Your First Analysis**
• Enter a URL or paste your content
• Choose your target keywords
• Get instant AI-powered recommendations

**Step 3: Review Your Results**
• See your SEO score and breakdown
• Get specific, actionable recommendations
• Track your progress over time

**Why Users Love SEO AI Pro:**
• Real-time analysis in under 2 seconds
• Specific, actionable recommendations
• Competitive intelligence that works
• Easy-to-understand insights

**Ready to Get Started?**
{{cta_button}}

Need help? Reply to this email or check out our getting started guide.

We can't wait to help you achieve SEO success!

Best regards,
The SEO AI Pro Team`,
          timing: 'Immediate',
          type: 'welcome',
          priority: 'high',
          status: 'ready',
          metrics: {
            sent: 3240,
            opened: 2034,
            clicked: 920,
            converted: 590,
            bounced: 12,
            unsubscribed: 8
          }
        },
        {
          id: 'activation-2',
          name: 'First Analysis Reminder',
          subject: 'Your first SEO analysis is waiting! 🎯',
          content: `Hi {{name},

We noticed you haven't run your first SEO analysis yet. Don't worry - we're here to help you get started!

**Why Your First Analysis Matters:**
• Establishes your baseline SEO performance
• Identifies quick wins you can implement today
• Shows you the power of AI-driven SEO
• Helps us personalize your experience

**How to Run Your First Analysis:**
1. Log in to your SEO AI Pro dashboard
2. Click "New Analysis" 
3. Enter your website URL or paste your content
4. Add your target keywords
5. Click "Analyze" and get instant results!

**What You'll Discover:**
• Your overall SEO score
• Specific recommendations for improvement
• Competitive insights
• Technical issues to fix
• Content optimization opportunities

**Pro Tip:**
Start with your most important page - usually your homepage or a key service page. This will give you the best foundation for optimization.

**Need Help Getting Started?**
• Watch our 2-minute getting started video
• Check out our knowledge base
• Reply to this email for personalized help

**Ready to Transform Your SEO?**
{{cta_button}}

Don't let your competitors get ahead - start optimizing today!

Best regards,
The SEO AI Pro Team`,
          timing: '24 hours after signup if no analysis',
          type: 'activation',
          priority: 'high',
          status: 'ready',
          metrics: {
            sent: 1200,
            opened: 840,
            clicked: 380,
            converted: 240,
            bounced: 8,
            unsubscribed: 4
          }
        },
        {
          id: 'activation-3',
          name: 'Success Path',
          subject: 'Your personalized SEO success path 📈',
          content: `Hi {{name},

Great job running your first analysis! Based on your results, we've created a personalized success path to help you get the most out of SEO AI Pro.

**Your Current Status:**
• SEO Score: {{seo_score}}/100
• Key Strengths: {{strengths}}
• Improvement Areas: {{improvement_areas}}

**Your 30-Day Success Plan:**

**Week 1: Foundation**
• Fix technical SEO issues (we found {{technical_issues_count}})
• Optimize your most important pages
• Set up keyword tracking

**Week 2: Content Optimization**
• Implement content recommendations
• Create content based on keyword opportunities
• Optimize existing content

**Week 3: Competitive Intelligence**
• Analyze your top 3 competitors
• Identify content gaps
• Develop competitive strategy

**Week 4: Growth & Scaling**
• Track your progress
• Expand to more pages
• Refine your strategy

**Tools to Help You Succeed:**
• Daily analysis tracking
• Weekly progress reports
• Competitor monitoring
• Keyword opportunity alerts

**What's Next:**
1. Log in to your dashboard
2. Check your "Success Path" tab
3. Follow the recommended actions
4. Track your progress

**Need Extra Help?**
Our team can provide personalized guidance. Reply to this email to schedule a free strategy session.

**Continue Your SEO Journey:**
{{cta_button}}

We're here to help you succeed every step of the way!

Best regards,
The SEO AI Pro Team`,
          timing: '48 hours after first analysis',
          type: 'follow-up',
          priority: 'medium',
          status: 'ready',
          metrics: {
            sent: 590,
            opened: 420,
            clicked: 210,
            converted: 180,
            bounced: 4,
            unsubscribed: 2
          }
        }
      ]
    },
    {
      id: 'feedback-sequence',
      name: 'Feedback & Nurturing Sequence',
      description: 'Collect feedback and nurture engaged users',
      trigger: '30 days after signup',
      audience: 'Active users',
      status: 'draft',
      metrics: {
        totalSent: 0,
        openRate: 0,
        clickRate: 0,
        conversionRate: 0,
        unsubscribeRate: 0
      },
      emails: [
        {
          id: 'feedback-1',
          name: 'How are we doing?',
          subject: 'Quick question: How is SEO AI Pro working for you? 🤔',
          content: `Hi {{name},

It's been about a month since you joined SEO AI Pro, and we'd love to hear about your experience!

**Your Feedback Matters:**
We're constantly improving SEO AI Pro, and your feedback helps us prioritize the right features and improvements.

**Quick Questions:**
1. How has SEO AI Pro helped your SEO efforts?
2. What features do you find most valuable?
3. What could we improve?
4. What features would you like to see next?

**Share Your Thoughts:**
{{feedback_survey_link}}

**Your Success Story:**
Have you seen great results? We'd love to feature your success story in our case studies and marketing materials!

**Share Your Story:**
{{success_story_link}}

**Thank You!**
As a thank you for your feedback, here's a special gift:
• 20% off your next 3 months
• Priority access to new features
• Exclusive webinar invitation

**Claim Your Gift:**
{{gift_link}}

We appreciate you being part of the SEO AI Pro community!

Best regards,
The SEO AI Pro Team`,
          timing: '30 days after signup',
          type: 'feedback',
          priority: 'medium',
          status: 'draft',
          metrics: {
            sent: 0,
            opened: 0,
            clicked: 0,
            converted: 0,
            bounced: 0,
            unsubscribed: 0
          }
        }
      ]
    }
  ];

  const automationRules: AutomationRule[] = [
    {
      id: 'activation-reminder',
      name: 'New User Activation',
      trigger: 'User signs up but doesn\'t run analysis',
      conditions: [
        'User signed up > 24 hours ago',
        'No analysis run',
        'User is active (logged in within 7 days)'
      ],
      actions: [
        'Send activation reminder email',
        'Add to "needs activation" segment',
        'Notify support team'
      ],
      status: 'active'
    },
    {
      id: 'win-back',
      name: 'Win Back Inactive Users',
      trigger: 'User inactive for 14 days',
      conditions: [
        'No login for 14 days',
        'Previously active user',
        'No recent analyses'
      ],
      actions: [
        'Send win-back email with special offer',
        'Add to "win-back" segment',
        'Schedule follow-up in 7 days'
      ],
      status: 'active'
    },
    {
      id: 'milestone-celebration',
      name: 'Milestone Celebration',
      trigger: 'User achieves milestone',
      conditions: [
        'User completes 10 analyses',
        'SEO score improvement > 20 points',
        'User is active'
      ],
      actions: [
        'Send celebration email',
        'Share milestone on social media (with permission)',
        'Offer upgrade incentive'
      ],
      status: 'draft'
    }
  ];

  const selectedSequenceData = emailSequences.find(seq => seq.id === selectedSequence);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Email Campaign Manager</h2>
        <p className="text-muted-foreground">
          Design, manage, and optimize your email marketing campaigns
        </p>
      </div>

      <Tabs defaultValue="sequences" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sequences">Email Sequences</TabsTrigger>
          <TabsTrigger value="automation">Automation Rules</TabsTrigger>
          <TabsTrigger value="analytics">Campaign Analytics</TabsTrigger>
          <TabsTrigger value="templates">Email Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="sequences" className="space-y-6">
          {/* Sequence Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {emailSequences.map((sequence) => (
              <Card key={sequence.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{sequence.name}</CardTitle>
                    <Badge variant={sequence.status === 'active' ? 'default' : 'secondary'}>
                      {sequence.status}
                    </Badge>
                  </div>
                  <CardDescription>{sequence.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm">
                      <div className="flex items-center justify-between">
                        <span>Trigger:</span>
                        <Badge variant="outline">{sequence.trigger}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Audience:</span>
                        <Badge variant="outline">{sequence.audience}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Emails:</span>
                        <span>{sequence.emails.length}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => setSelectedSequence(sequence.id)}
                    >
                      View Sequence
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sequence Details */}
          {selectedSequenceData && (
            <div className="space-y-6">
              {/* Sequence Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">{selectedSequenceData.name}</CardTitle>
                      <CardDescription>{selectedSequenceData.description}</CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={selectedSequenceData.status === 'active' ? 'default' : 'secondary'}>
                        {selectedSequenceData.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedSequenceData.metrics.totalSent.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Total Sent</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedSequenceData.metrics.openRate}%</div>
                      <div className="text-sm text-muted-foreground">Open Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedSequenceData.metrics.clickRate}%</div>
                      <div className="text-sm text-muted-foreground">Click Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedSequenceData.metrics.conversionRate}%</div>
                      <div className="text-sm text-muted-foreground">Conversion</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedSequenceData.metrics.unsubscribeRate}%</div>
                      <div className="text-sm text-muted-foreground">Unsubscribe</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Email Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle>Email Timeline</CardTitle>
                  <CardDescription>Sequence flow and timing</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedSequenceData.emails.map((email, index) => (
                      <div key={email.id} className="flex items-start space-x-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            email.status === 'sent' ? 'bg-green-500 text-white' :
                            email.status === 'ready' ? 'bg-blue-500 text-white' :
                            'bg-gray-500 text-white'
                          }`}>
                            {index + 1}
                          </div>
                          {index < selectedSequenceData.emails.length - 1 && (
                            <div className="w-0.5 h-12 bg-border mt-2"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{email.name}</h4>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline">{email.timing}</Badge>
                              <Badge variant={email.priority === 'high' ? 'default' : 'secondary'}>
                                {email.priority}
                              </Badge>
                              <Badge variant={email.status === 'sent' ? 'default' : 'secondary'}>
                                {email.status}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{email.subject}</p>
                          <div className="grid grid-cols-5 gap-2 text-xs">
                            <div className="text-center">
                              <div className="font-medium">{email.metrics.sent}</div>
                              <div className="text-muted-foreground">Sent</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">{email.metrics.opened}</div>
                              <div className="text-muted-foreground">Opened</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">{email.metrics.clicked}</div>
                              <div className="text-muted-foreground">Clicked</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">{email.metrics.converted}</div>
                              <div className="text-muted-foreground">Converted</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">{email.metrics.unsubscribed}</div>
                              <div className="text-muted-foreground">Unsub</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Email Editor */}
              <Card>
                <CardHeader>
                  <CardTitle>Email Editor</CardTitle>
                  <CardDescription>Create and customize email content</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Email Type</label>
                      <Select value={customEmail.type} onValueChange={(value) => setCustomEmail({...customEmail, type: value as any})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="welcome">Welcome</SelectItem>
                          <SelectItem value="activation">Activation</SelectItem>
                          <SelectItem value="follow-up">Follow-up</SelectItem>
                          <SelectItem value="promotion">Promotion</SelectItem>
                          <SelectItem value="feedback">Feedback</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Timing</label>
                      <Input 
                        value={customEmail.timing} 
                        onChange={(e) => setCustomEmail({...customEmail, timing: e.target.value})}
                        placeholder="e.g., Immediate, 24 hours after, 3 days after"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Subject</label>
                    <Input 
                      value={customEmail.subject} 
                      onChange={(e) => setCustomEmail({...customEmail, subject: e.target.value})}
                      placeholder="Email subject line"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Content</label>
                    <Textarea 
                      value={customEmail.content} 
                      onChange={(e) => setCustomEmail({...customEmail, content: e.target.value})}
                      rows={12}
                      placeholder="Email content with variables like {{name}}, {{cta_button}}, etc."
                      className="font-mono text-sm"
                    />
                  </div>

                  <div className="bg-muted p-3 rounded-lg">
                    <h4 className="font-medium mb-2">Available Variables:</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                      <code className="bg-background px-2 py-1 rounded">{{name}}</code>
                      <code className="bg-background px-2 py-1 rounded">{{email}}</code>
                      <code className="bg-background px-2 py-1 rounded">{{seo_score}}</code>
                      <code className="bg-background px-2 py-1 rounded">{{referral_code}}</code>
                      <code className="bg-background px-2 py-1 rounded">{{cta_button}}</code>
                      <code className="bg-background px-2 py-1 rounded">{{strengths}}</code>
                      <code className="bg-background px-2 py-1 rounded">{{improvement_areas}}</code>
                      <code className="bg-background px-2 py-1 rounded">{{technical_issues_count}}</code>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={() => copyToClipboard(customEmail.subject)}>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy Subject
                    </Button>
                    <Button variant="outline" onClick={() => copyToClipboard(customEmail.content)}>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy Content
                    </Button>
                    <Button variant="outline">
                      <Save className="w-4 h-4 mr-1" />
                      Save Email
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          {/* Automation Rules */}
          <Card>
            <CardHeader>
              <CardTitle>Automation Rules</CardTitle>
              <CardDescription>Automated email triggers and actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {automationRules.map((rule) => (
                  <div key={rule.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{rule.name}</h4>
                        <p className="text-sm text-muted-foreground">Trigger: {rule.trigger}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={rule.status === 'active' ? 'default' : 'secondary'}>
                          {rule.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium text-sm mb-2">Conditions</h5>
                        <div className="space-y-1">
                          {rule.conditions.map((condition, index) => (
                            <div key={index} className="text-sm text-muted-foreground flex items-center space-x-2">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                              <span>{condition}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm mb-2">Actions</h5>
                        <div className="space-y-1">
                          {rule.actions.map((action, index) => (
                            <div key={index} className="text-sm text-muted-foreground flex items-center space-x-2">
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                              <span>{action}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Create New Rule */}
          <Card>
            <CardHeader>
              <CardTitle>Create New Automation Rule</CardTitle>
              <CardDescription>Set up automated email triggers and actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Rule Name</label>
                    <Input placeholder="Enter rule name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Trigger</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select trigger" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="signup">User signs up</SelectItem>
                        <SelectItem value="analysis">User runs analysis</SelectItem>
                        <SelectItem value="inactive">User inactive</SelectItem>
                        <SelectItem value="milestone">User achieves milestone</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Conditions</label>
                  <div className="space-y-2">
                    <Input placeholder="Condition 1" />
                    <Input placeholder="Condition 2" />
                    <Button variant="outline" size="sm">
                      Add Condition
                    </Button>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Actions</label>
                  <div className="space-y-2">
                    <Input placeholder="Action 1" />
                    <Input placeholder="Action 2" />
                    <Button variant="outline" size="sm">
                      Add Action
                    </Button>
                  </div>
                </div>
                
                <Button>
                  Create Automation Rule
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Campaign Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Sent</CardTitle>
                <Mail className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18,660</div>
                <p className="text-xs text-muted-foreground">
                  +12% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Open Rate</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">52.4%</div>
                <p className="text-xs text-muted-foreground">
                  +3.2% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Click Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18.7%</div>
                <p className="text-xs text-muted-foreground">
                  +1.8% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conversion</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">11.2%</div>
                <p className="text-xs text-muted-foreground">
                  +2.1% from last week
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Sequence Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Sequence Performance</CardTitle>
              <CardDescription>Compare performance across all email sequences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {emailSequences.map((sequence) => (
                  <div key={sequence.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="font-medium">{sequence.name}</div>
                      <div className="text-sm text-muted-foreground">{sequence.audience}</div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="text-center">
                        <div className="font-medium">{sequence.metrics.openRate}%</div>
                        <div className="text-muted-foreground">Open</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{sequence.metrics.clickRate}%</div>
                        <div className="text-muted-foreground">Click</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{sequence.metrics.conversionRate}%</div>
                        <div className="text-muted-foreground">Convert</div>
                      </div>
                      <Badge variant="outline">
                        {sequence.metrics.totalSent.toLocaleString()}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          {/* Email Templates Library */}
          <Card>
            <CardHeader>
              <CardTitle>Email Templates Library</CardTitle>
              <CardDescription>Pre-built templates for common email scenarios</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    name: 'Welcome Email',
                    description: 'Warm welcome for new users',
                    category: 'Onboarding',
                    usage: 1250
                  },
                  {
                    name: 'Feature Announcement',
                    description: 'Announce new features and updates',
                    category: 'Product',
                    usage: 890
                  },
                  {
                    name: 'Win-back Campaign',
                    description: 'Re-engage inactive users',
                    category: 'Retention',
                    usage: 650
                  },
                  {
                    name: 'Case Study',
                    description: 'Share customer success stories',
                    category: 'Social Proof',
                    usage: 420
                  },
                  {
                    name: 'Feedback Request',
                    description: 'Collect user feedback',
                    category: 'Research',
                    usage: 780
                  },
                  {
                    name: 'Promotional Offer',
                    description: 'Special offers and discounts',
                    category: 'Sales',
                    usage: 1100
                  }
                ].map((template, index) => (
                  <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-base">{template.name}</CardTitle>
                      <CardDescription>{template.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{template.category}</Badge>
                        <span className="text-sm text-muted-foreground">{template.usage} uses</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Template Builder */}
          <Card>
            <CardHeader>
              <CardTitle>Template Builder</CardTitle>
              <CardDescription>Create custom email templates with drag-and-drop editor</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Template Name</label>
                    <Input placeholder="Enter template name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="welcome">Welcome</SelectItem>
                        <SelectItem value="promotion">Promotion</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                        <SelectItem value="notification">Notification</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Subject Line</label>
                  <Input placeholder="Enter subject line" />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Pre-header</label>
                  <Input placeholder="Enter pre-header text" />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Email Content</label>
                  <Textarea 
                    rows={12}
                    placeholder="Write your email content here..."
                  />
                </div>
                
                <div className="flex space-x-2">
                  <Button>
                    <Save className="w-4 h-4 mr-1" />
                    Save Template
                  </Button>
                  <Button variant="outline">
                    <Play className="w-4 h-4 mr-1" />
                    Preview
                  </Button>
                  <Button variant="outline">
                    <Send className="w-4 h-4 mr-1" />
                    Test Send
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}