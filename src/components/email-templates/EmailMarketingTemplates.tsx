'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Mail, 
  Copy, 
  Download, 
  Eye, 
  Send, 
  Calendar, 
  Users, 
  TrendingUp,
  Star,
  Gift,
  Rocket,
  CheckCircle,
  Clock,
  Zap,
  Target,
  Crown
} from 'lucide-react';

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  type: 'welcome' | 'beta-invite' | 'onboarding' | 'referral' | 'launch-announcement';
  timing: string;
  targetAudience: string;
  expectedOpenRate: string;
  expectedClickRate: string;
}

export function EmailMarketingTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [customSubject, setCustomSubject] = useState('');
  const [customContent, setCustomContent] = useState('');

  const templates: EmailTemplate[] = [
    {
      id: 'waitlist-welcome',
      name: 'Waitlist Welcome',
      subject: 'Welcome to the SEO AI Pro Waitlist! 🚀',
      content: `Hi {{name}},

Thank you for joining the SEO AI Pro waitlist! We're thrilled to have you as part of our early community.

You're currently #{{position}} in line for beta access. Here's what you can expect:

✨ What's Coming:
- AI-powered SEO analysis
- Competitive intelligence tools
- Real-time optimization suggestions
- Advanced keyword research
- Technical SEO audits

🎯 Your Benefits:
- Early access to cutting-edge features
- Special beta pricing when we launch
- Direct influence on product development
- Priority support from our team

📈 Next Steps:
We'll send you an invitation as soon as your spot is available. In the meantime, you can:

1. Follow us on Twitter for updates
2. Join our Discord community
3. Refer friends to move up the waitlist

Your referral code: {{referral_code}}
Share this link: {{referral_link}}

We can't wait to help you revolutionize your SEO strategy!

Best regards,
The SEO AI Pro Team`,
      type: 'welcome',
      timing: 'Immediate',
      targetAudience: 'New waitlist signups',
      expectedOpenRate: '45-55%',
      expectedClickRate: '15-25%',
    },
    {
      id: 'beta-invitation',
      name: 'Beta Access Invitation',
      subject: 'Your SEO AI Pro Beta Access is Ready! 🎉',
      content: `Hi {{name}},

Great news! Your beta access to SEO AI Pro is now ready.

🚀 Your Access Details:
- Invite Code: {{invite_code}}
- Access Link: {{access_link}}
- Plan: Beta (Full Access)

✨ What You Can Do Now:
1. Complete your onboarding
2. Run your first SEO analysis
3. Explore competitive intelligence
4. Set up your website optimization

🎯 Beta Perks:
- Full access to all features
- Priority support
- 50% discount on annual plans after launch
- Influence future development

📚 Getting Started:
We've prepared a quick start guide to help you make the most of your beta access. Check it out here: {{getting_started_link}}

Your feedback is incredibly valuable to us. As you explore the platform, please share your thoughts through the feedback button in the app.

Ready to transform your SEO strategy? Click here to get started:
{{cta_button}}

We're excited to have you on board!

Best regards,
The SEO AI Pro Team`,
      type: 'beta-invite',
      timing: 'When beta access is granted',
      targetAudience: 'Waitlist members getting beta access',
      expectedOpenRate: '60-70%',
      expectedClickRate: '25-35%',
    },
    {
      id: 'onboarding-series-1',
      name: 'Onboarding Series - Day 1',
      subject: 'Welcome to SEO AI Pro - Let\'s Get Started! 🎯',
      content: `Hi {{name}},

Welcome aboard! We're excited to help you unlock the power of AI-driven SEO optimization.

🎯 Today's Mission: Set Up Your First Analysis
1. Add your website URL
2. Choose your target keywords
3. Run your first comprehensive SEO audit

✨ Why This Matters:
- Get instant insights into your current SEO performance
- Identify quick wins for immediate improvement
- Establish a baseline for tracking progress

📈 What You'll Discover:
- Overall SEO score and breakdown
- Technical issues that need attention
- Content optimization opportunities
- Competitive positioning

💡 Pro Tip:
Start with your most important page - usually your homepage or a key service page. This will give you the best foundation for optimization.

Ready to dive in? Click here to start your first analysis:
{{cta_button}}

Tomorrow, we'll explore how to use competitive intelligence to outrank your competitors.

Happy optimizing!
The SEO AI Pro Team`,
      type: 'onboarding',
      timing: 'Day 1 after signup',
      targetAudience: 'New beta users',
      expectedOpenRate: '50-60%',
      expectedClickRate: '20-30%',
    },
    {
      id: 'referral-reward',
      name: 'Referral Reward Notification',
      subject: 'Congratulations! You\'ve Earned a Reward! 🎁',
      content: `Hi {{name}},

Fantastic news! Someone you referred has just joined SEO AI Pro, and you've earned a reward!

🎉 Your Reward:
- {{reward_days}} days of free access
- New total: {{total_rewards}} days earned

📊 Your Referral Stats:
- Total referrals: {{total_referrals}}
- Completed referrals: {{completed_referrals}}
- Conversion rate: {{conversion_rate}}%

🚀 What's Next:
Your free access days will be automatically applied to your account. Keep sharing your referral code to earn more rewards!

Your referral code: {{referral_code}}
Share link: {{referral_link}}

💡 Next Reward Milestone:
You're {{referrals_to_next_reward}} referrals away from your next reward - {{next_reward}}!

Thank you for helping us grow the SEO AI Pro community. Your support means everything to us!

Keep sharing and earning!
The SEO AI Pro Team`,
      type: 'referral',
      timing: 'When referral is completed',
      targetAudience: 'Users with successful referrals',
      expectedOpenRate: '70-80%',
      expectedClickRate: '30-40%',
    },
    {
      id: 'launch-announcement',
      name: 'Launch Announcement',
      subject: 'SEO AI Pro is Now Live! 🚀 Special Launch Offer Inside',
      content: `Hi {{name}},

The moment we've all been waiting for has arrived! SEO AI Pro is now officially launched and available to everyone.

🎉 Launch Special Offer:
As an early supporter, you get exclusive launch pricing:
- 50% off your first 3 months
- Annual plans save 60%
- All beta users keep their current benefits

🚀 What's New in Launch:
- Advanced AI algorithms
- Enhanced competitive intelligence
- Mobile app (coming soon)
- Team collaboration features
- API access for developers

✨ Why Upgrade Now:
- Lock in launch pricing forever
- Access to all new features
- Priority support
- Early access to future updates

📈 Success Stories:
Beta users have seen amazing results:
- Average 40% increase in organic traffic
- 60% faster content optimization
- 3x improvement in keyword rankings

Ready to take your SEO to the next level?
{{cta_button}}

Your referral code still works! Share it with friends and earn rewards:
{{referral_link}}

Thank you for being part of our journey. Here's to your SEO success!

Best regards,
The SEO AI Pro Team`,
      type: 'launch-announcement',
      timing: 'Launch day',
      targetAudience: 'All users and waitlist',
      expectedOpenRate: '55-65%',
      expectedClickRate: '25-35%',
    },
  ];

  const automationSequences = [
    {
      name: 'Waitlist Nurture',
      description: 'Keep waitlist members engaged with regular updates',
      emails: [
        { day: 0, template: 'waitlist-welcome' },
        { day: 3, template: 'feature-spotlight-1' },
        { day: 7, template: 'social-proof' },
        { day: 14, template: 'beta-timeline' },
      ],
    },
    {
      name: 'Beta User Onboarding',
      description: 'Guide new beta users through the platform',
      emails: [
        { day: 0, template: 'beta-invitation' },
        { day: 1, template: 'onboarding-series-1' },
        { day: 3, template: 'onboarding-series-2' },
        { day: 7, template: 'onboarding-series-3' },
        { day: 14, template: 'feedback-request' },
      ],
    },
    {
      name: 'Launch Campaign',
      description: 'Announce launch and drive conversions',
      emails: [
        { day: -7, template: 'launch-teaser' },
        { day: 0, template: 'launch-announcement' },
        { day: 1, template: 'launch-reminder' },
        { day: 3, template: 'launch-social-proof' },
        { day: 7, template: 'launch-offer-expiry' },
      ],
    },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const downloadTemplate = (template: EmailTemplate) => {
    const content = `Subject: ${template.subject}

${template.content}

---
Template: ${template.name}
Type: ${template.type}
Timing: ${template.timing}
Target Audience: ${template.targetAudience}
Expected Open Rate: ${template.expectedOpenRate}
Expected Click Rate: ${template.expectedClickRate}
`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.name.replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Email Marketing Templates</h2>
        <p className="text-muted-foreground">
          Professional email templates for your launch campaign
        </p>
      </div>

      <Tabs defaultValue="templates" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="templates">Email Templates</TabsTrigger>
          <TabsTrigger value="sequences">Automation Sequences</TabsTrigger>
          <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-6">
          {/* Template Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {['welcome', 'beta-invite', 'onboarding', 'referral', 'launch-announcement'].map((type) => (
              <Card key={type} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg capitalize">
                    {type.replace('-', ' ')}
                  </CardTitle>
                  <CardDescription>
                    {templates.filter(t => t.type === type).length} templates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {templates.filter(t => t.type === type).slice(0, 2).map(template => (
                      <div key={template.id} className="text-sm">
                        <div className="font-medium">{template.name}</div>
                        <div className="text-muted-foreground">{template.timing}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Template Details */}
          {selectedTemplate && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{selectedTemplate.name}</CardTitle>
                    <CardDescription>{selectedTemplate.type}</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(selectedTemplate.content)}
                    >
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadTemplate(selectedTemplate)}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">Timing</label>
                    <div className="text-sm text-muted-foreground">{selectedTemplate.timing}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Expected Open Rate</label>
                    <div className="text-sm text-muted-foreground">{selectedTemplate.expectedOpenRate}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Expected Click Rate</label>
                    <div className="text-sm text-muted-foreground">{selectedTemplate.expectedClickRate}</div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Subject</label>
                  <Input value={customSubject || selectedTemplate.subject} onChange={(e) => setCustomSubject(e.target.value)} />
                </div>

                <div>
                  <label className="text-sm font-medium">Content</label>
                  <Textarea 
                    value={customContent || selectedTemplate.content} 
                    onChange={(e) => setCustomContent(e.target.value)}
                    rows={15}
                    className="font-mono text-sm"
                  />
                </div>

                <div className="bg-muted p-3 rounded-lg">
                  <h4 className="font-medium mb-2">Available Variables:</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                    <code className="bg-background px-2 py-1 rounded">{{name}}</code>
                    <code className="bg-background px-2 py-1 rounded">{{email}}</code>
                    <code className="bg-background px-2 py-1 rounded">{{position}}</code>
                    <code className="bg-background px-2 py-1 rounded">{{referral_code}}</code>
                    <code className="bg-background px-2 py-1 rounded">{{referral_link}}</code>
                    <code className="bg-background px-2 py-1 rounded">{{invite_code}}</code>
                    <code className="bg-background px-2 py-1 rounded">{{cta_button}}</code>
                    <code className="bg-background px-2 py-1 rounded">{{getting_started_link}}</code>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* All Templates List */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">All Templates</h3>
            <div className="grid gap-4">
              {templates.map((template) => (
                <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        <CardDescription>{template.subject}</CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{template.type}</Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedTemplate(template)}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="font-medium">Timing</div>
                        <div className="text-muted-foreground">{template.timing}</div>
                      </div>
                      <div>
                        <div className="font-medium">Audience</div>
                        <div className="text-muted-foreground">{template.targetAudience}</div>
                      </div>
                      <div>
                        <div className="font-medium">Open Rate</div>
                        <div className="text-muted-foreground">{template.expectedOpenRate}</div>
                      </div>
                      <div>
                        <div className="font-medium">Click Rate</div>
                        <div className="text-muted-foreground">{template.expectedClickRate}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="sequences" className="space-y-6">
          <div className="space-y-6">
            {automationSequences.map((sequence, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{sequence.name}</CardTitle>
                  <CardDescription>{sequence.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sequence.emails.map((email, emailIndex) => (
                      <div key={emailIndex} className="flex items-center space-x-4 p-3 border rounded-lg">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <Mail className="w-4 h-4 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">Day {email.day}</div>
                          <div className="text-sm text-muted-foreground">{email.template}</div>
                        </div>
                        <Badge variant="outline">
                          {email.day === 0 ? 'Immediate' : `Day ${email.day}`}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Sent</CardTitle>
                <Mail className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12,345</div>
                <p className="text-xs text-muted-foreground">
                  +12% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Open Rate</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">58.2%</div>
                <p className="text-xs text-muted-foreground">
                  +2.1% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Click Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24.7%</div>
                <p className="text-xs text-muted-foreground">
                  +1.8% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conversions</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">342</div>
                <p className="text-xs text-muted-foreground">
                  +18 from last week
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Email Performance by Template</CardTitle>
              <CardDescription>
                Track how each template is performing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templates.map((template) => (
                  <div key={template.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{template.name}</div>
                      <div className="text-sm text-muted-foreground">{template.type}</div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div>
                        <div className="font-medium">1,234</div>
                        <div className="text-muted-foreground">Sent</div>
                      </div>
                      <div>
                        <div className="font-medium">62.1%</div>
                        <div className="text-muted-foreground">Open</div>
                      </div>
                      <div>
                        <div className="font-medium">28.4%</div>
                        <div className="text-muted-foreground">Click</div>
                      </div>
                      <Badge variant="outline">
                        {template.expectedOpenRate}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}