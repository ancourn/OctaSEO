'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Download, 
  Copy, 
  Mail, 
  Share2, 
  FileText, 
  Image, 
  Video, 
  Calendar,
  TrendingUp,
  Users,
  Star,
  Award,
  Globe,
  BarChart3,
  Rocket,
  Zap,
  Target,
  Crown,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

interface PressRelease {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'launch' | 'funding' | 'partnership' | 'milestone';
  status: 'draft' | 'ready' | 'distributed';
  distribution: string[];
}

interface MediaAsset {
  id: string;
  name: string;
  type: 'logo' | 'screenshot' | 'video' | 'infographic';
  description: string;
  fileSize: string;
  dimensions: string;
  url: string;
}

interface PressContact {
  name: string;
  role: string;
  email: string;
  phone: string;
  timezone: string;
}

export function PressKit() {
  const [selectedRelease, setSelectedRelease] = useState<PressRelease | null>(null);
  const [customRelease, setCustomRelease] = useState({
    title: '',
    content: '',
    date: '',
    category: 'launch',
  });

  const pressReleases: PressRelease[] = [
    {
      id: 'launch-announcement',
      title: 'SEO AI Pro Launches Revolutionary AI-Powered SEO Optimization Platform',
      content: `FOR IMMEDIATE RELEASE

SEO AI Pro Launches Revolutionary AI-Powered SEO Optimization Platform

SAN FRANCISCO, CA – [Date] – SEO AI Pro, a cutting-edge technology company, today announced the launch of its revolutionary AI-powered SEO optimization platform. The platform leverages advanced artificial intelligence to provide real-time SEO analysis, competitive intelligence, and actionable recommendations for businesses of all sizes.

Key features of SEO AI Pro include:
• Real-time AI-powered content analysis
• Advanced competitive intelligence tools
• Automated keyword research and clustering
• Technical SEO audit and recommendations
• Semantic enrichment and LSI keyword suggestions
• Comprehensive analytics and reporting

"We're excited to introduce SEO AI Pro to the market," said [CEO Name], CEO of SEO AI Pro. "Our platform addresses the growing need for intelligent, automated SEO solutions that can keep pace with the rapidly evolving digital landscape. With SEO AI Pro, businesses can achieve better search rankings, drive more organic traffic, and ultimately grow their revenue."

Early beta testing has shown impressive results:
• 40% average increase in organic traffic
• 60% faster content optimization
• 3x improvement in keyword rankings
• 50% reduction in SEO workload

The platform is designed for marketers, content creators, SEO professionals, and business owners who want to improve their search engine visibility without requiring extensive technical expertise.

SEO AI Pro offers flexible pricing plans starting at $29/month for individuals, with team and enterprise packages available. The company is currently offering a special launch promotion with 50% off the first three months for new subscribers.

About SEO AI Pro:
SEO AI Pro is a technology company dedicated to revolutionizing SEO through artificial intelligence. Founded by experienced digital marketing and AI professionals, the company's mission is to make advanced SEO optimization accessible to businesses of all sizes.

Media Contact:
[Name]
[Title]
[Email]
[Phone]
[Website]

###`,
      date: new Date().toISOString().split('T')[0],
      category: 'launch',
      status: 'ready',
      distribution: ['techcrunch', 'venturebeat', 'forbes', 'mashable', 'techradar'],
    },
    {
      id: 'beta-success',
      title: 'SEO AI Pro Reports 40% Average Traffic Increase for Beta Users',
      content: `FOR IMMEDIATE RELEASE

SEO AI Pro Reports 40% Average Traffic Increase for Beta Users

SAN FRANCISCO, CA – [Date] – SEO AI Pro, the AI-powered SEO optimization platform, today announced impressive results from its beta testing program, with users experiencing an average 40% increase in organic traffic within the first three months of use.

The beta program, which included over 2,000 participants from various industries, demonstrated the platform's effectiveness in helping businesses improve their search engine rankings and drive more qualified traffic to their websites.

Key beta program statistics:
• 40% average increase in organic traffic
• 60% faster content optimization process
• 3x improvement in target keyword rankings
• 85% user satisfaction rate
• 92% would recommend to colleagues

"We're thrilled with the results from our beta program," said [CEO Name], CEO of SEO AI Pro. "These numbers validate our approach to AI-powered SEO optimization and demonstrate the real value we're bringing to businesses. Our users are not just seeing improvements in their metrics; they're saving time and resources while achieving better results."

Notable beta user success stories include:
• A marketing agency increased client traffic by 67%
• An e-commerce store saw a 45% increase in organic revenue
• A SaaS company improved their keyword rankings by 180%
• A content creator grew their audience by 52%

Based on the success of the beta program, SEO AI Pro is now opening the platform to the general public, with special pricing available for early adopters.

About SEO AI Pro:
SEO AI Pro is a technology company dedicated to revolutionizing SEO through artificial intelligence. The platform provides real-time SEO analysis, competitive intelligence, and actionable recommendations for businesses of all sizes.

Media Contact:
[Name]
[Title]
[Email]
[Phone]
[Website]

###`,
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      category: 'milestone',
      status: 'ready',
      distribution: ['searchengineland', 'searchenginejournal', 'marketingland', 'hubspot'],
    },
  ];

  const mediaAssets: MediaAsset[] = [
    {
      id: 'logo-primary',
      name: 'SEO AI Pro Primary Logo',
      type: 'logo',
      description: 'Primary logo in PNG format with transparent background',
      fileSize: '245 KB',
      dimensions: '2000x2000',
      url: '/assets/logo-primary.png',
    },
    {
      id: 'logo-dark',
      name: 'SEO AI Pro Dark Logo',
      type: 'logo',
      description: 'Dark version of the primary logo',
      fileSize: '238 KB',
      dimensions: '2000x2000',
      url: '/assets/logo-dark.png',
    },
    {
      id: 'screenshot-dashboard',
      name: 'Platform Dashboard',
      type: 'screenshot',
      description: 'Main dashboard showing SEO analysis and metrics',
      fileSize: '1.2 MB',
      dimensions: '1920x1080',
      url: '/assets/screenshot-dashboard.png',
    },
    {
      id: 'screenshot-analysis',
      name: 'SEO Analysis View',
      type: 'screenshot',
      description: 'Detailed SEO analysis with recommendations',
      fileSize: '1.1 MB',
      dimensions: '1920x1080',
      url: '/assets/screenshot-analysis.png',
    },
    {
      id: 'demo-video',
      name: 'Platform Demo Video',
      type: 'video',
      description: '2-minute platform overview and demo',
      fileSize: '45 MB',
      dimensions: '1920x1080',
      url: '/assets/demo-video.mp4',
    },
    {
      id: 'infographic-results',
      name: 'Results Infographic',
      type: 'infographic',
      description: 'Visual representation of beta program results',
      fileSize: '890 KB',
      dimensions: '1200x2400',
      url: '/assets/infographic-results.png',
    },
  ];

  const pressContacts: PressContact[] = [
    {
      name: 'Sarah Johnson',
      role: 'Head of Communications',
      email: 'press@seoaipro.com',
      phone: '+1 (555) 123-4567',
      timezone: 'PST',
    },
    {
      name: 'Michael Chen',
      role: 'PR Manager',
      email: 'media@seoaipro.com',
      phone: '+1 (555) 123-4568',
      timezone: 'PST',
    },
  ];

  const companyFacts = [
    { label: 'Founded', value: '2023' },
    { label: 'Headquarters', value: 'San Francisco, CA' },
    { label: 'Team Size', value: '15+' },
    { label: 'Beta Users', value: '2,000+' },
    { label: 'Funding', value: 'Seed Stage' },
    { label: 'Target Market', value: 'Global' },
  ];

  const keyMetrics = [
    { label: 'Avg. Traffic Increase', value: '40%' },
    { label: 'Time Saved', value: '60%' },
    { label: 'Ranking Improvement', value: '3x' },
    { label: 'User Satisfaction', value: '85%' },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const downloadAsset = (asset: MediaAsset) => {
    // In a real implementation, this would download the actual file
    alert(`Downloading ${asset.name}...`);
  };

  const sendToPress = (release: PressRelease) => {
    alert(`Sending press release to ${release.distribution.join(', ')}...`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Press Kit</h2>
        <p className="text-muted-foreground">
          Media resources, press releases, and company information
        </p>
      </div>

      <Tabs defaultValue="releases" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="releases">Press Releases</TabsTrigger>
          <TabsTrigger value="media">Media Assets</TabsTrigger>
          <TabsTrigger value="company">Company Info</TabsTrigger>
          <TabsTrigger value="contacts">Press Contacts</TabsTrigger>
        </TabsList>

        <TabsContent value="releases" className="space-y-6">
          {/* Press Releases */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Press Releases</h3>
              <Button>
                <FileText className="w-4 h-4 mr-1" />
                New Release
              </Button>
            </div>

            <div className="grid gap-4">
              {pressReleases.map((release) => (
                <Card key={release.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{release.title}</CardTitle>
                        <CardDescription>
                          {new Date(release.date).toLocaleDateString()} • {release.category}
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={release.status === 'ready' ? 'default' : 'secondary'}>
                          {release.status}
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedRelease(release)}
                        >
                          <FileText className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Distribution: {release.distribution.join(', ')}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const sendToPress = (release: PressRelease) => {
                            alert(`Sending press release to ${release.distribution.join(', ')}...`);
                          };
                          sendToPress(release);
                        }}
                        disabled={release.status !== 'ready'}
                      >
                        <Share2 className="w-4 h-4 mr-1" />
                        Send to Press
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Press Release Editor */}
          {selectedRelease && (
            <Card>
              <CardHeader>
                <CardTitle>Press Release Editor</CardTitle>
                <CardDescription>Edit and customize the press release</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Title</label>
                    <Input 
                      value={selectedRelease.title} 
                      onChange={(e) => setSelectedRelease({...selectedRelease, title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Date</label>
                    <Input 
                      type="date" 
                      value={selectedRelease.date}
                      onChange={(e) => setSelectedRelease({...selectedRelease, date: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Content</label>
                  <Textarea 
                    value={selectedRelease.content} 
                    onChange={(e) => setSelectedRelease({...selectedRelease, content: e.target.value})}
                    rows={20}
                    className="font-mono text-sm"
                  />
                </div>

                <div className="flex space-x-2">
                  <Button onClick={() => copyToClipboard(selectedRelease.content)}>
                    <Copy className="w-4 h-4 mr-1" />
                    Copy Content
                  </Button>
                  <Button variant="outline" onClick={() => downloadAsset({
                    id: 'press-release',
                    name: `${selectedRelease.title.replace(/\s+/g, '-')}.txt`,
                    type: 'logo',
                    description: 'Press release text',
                    fileSize: '5 KB',
                    dimensions: '',
                    url: '',
                  })}>
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                  <Button variant="outline" onClick={() => sendToPress(selectedRelease)}>
                    <Share2 className="w-4 h-4 mr-1" />
                    Send to Press
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="media" className="space-y-6">
          {/* Media Assets */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Media Assets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mediaAssets.map((asset) => (
                <Card key={asset.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{asset.name}</CardTitle>
                      <Badge variant="outline">{asset.type}</Badge>
                    </div>
                    <CardDescription>{asset.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="bg-muted p-4 rounded-lg text-center">
                        {asset.type === 'logo' && (
                          <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <Image className="w-8 h-8 text-primary" alt="Logo" />
                          </div>
                        )}
                        {asset.type === 'screenshot' && (
                          <div className="w-16 h-16 bg-muted-foreground/10 rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <Image className="w-8 h-8 text-muted-foreground" alt="Screenshot" />
                          </div>
                        )}
                        {asset.type === 'video' && (
                          <div className="w-16 h-16 bg-red-100 rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <Video className="w-8 h-8 text-red-600" />
                          </div>
                        )}
                        {asset.type === 'infographic' && (
                          <div className="w-16 h-16 bg-green-100 rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <BarChart3 className="w-8 h-8 text-green-600" />
                          </div>
                        )}
                        <div className="text-sm text-muted-foreground">
                          {asset.dimensions}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>{asset.fileSize}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => downloadAsset(asset)}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="company" className="space-y-6">
          {/* Company Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Company Overview</CardTitle>
                <CardDescription>About SEO AI Pro</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    SEO AI Pro is a technology company dedicated to revolutionizing SEO through artificial intelligence. 
                    Founded in 2023, our mission is to make advanced SEO optimization accessible to businesses of all sizes.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Our platform leverages cutting-edge AI technology to provide real-time SEO analysis, competitive intelligence, 
                    and actionable recommendations that help businesses improve their search engine rankings and drive more organic traffic.
                  </p>
                  <div className="flex items-center space-x-2">
                    <Globe className="w-4 h-4" />
                    <span className="text-sm">www.seoaipro.com</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Metrics</CardTitle>
                <CardDescription>Performance highlights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {keyMetrics.map((metric, index) => (
                    <div key={index} className="text-center p-3 border rounded-lg">
                      <div className="text-2xl font-bold text-primary">{metric.value}</div>
                      <div className="text-sm text-muted-foreground">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Company Facts */}
          <Card>
            <CardHeader>
              <CardTitle>Company Facts</CardTitle>
              <CardDescription>Quick facts about SEO AI Pro</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {companyFacts.map((fact, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <div>
                      <div className="font-medium">{fact.value}</div>
                      <div className="text-sm text-muted-foreground">{fact.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Mission & Vision */}
          <Card>
            <CardHeader>
              <CardTitle>Mission & Vision</CardTitle>
              <CardDescription>Our purpose and goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Mission</h4>
                  <p className="text-sm text-muted-foreground">
                    To democratize advanced SEO optimization through artificial intelligence, 
                    making it accessible and effective for businesses of all sizes to achieve 
                    their digital marketing goals.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Vision</h4>
                  <p className="text-sm text-muted-foreground">
                    To become the leading AI-powered SEO platform globally, empowering millions 
                    of businesses to succeed in the digital landscape through intelligent, 
                    automated, and actionable SEO solutions.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts" className="space-y-6">
          {/* Press Contacts */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Press Contacts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pressContacts.map((contact, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle>{contact.name}</CardTitle>
                    <CardDescription>{contact.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">{contact.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">{contact.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">{contact.timezone}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Media Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle>Media Guidelines</CardTitle>
              <CardDescription>Guidelines for using SEO AI Pro assets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Logo Usage</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Use the provided logo files without modification</li>
                    <li>• Maintain clear space around the logo</li>
                    <li>• Do not stretch, distort, or alter the logo</li>
                    <li>• Use on white or light backgrounds when possible</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Screenshots & Images</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Use provided screenshots for editorial purposes</li>
                    <li>• Do not alter or manipulate screenshots</li>
                    <li>• Include appropriate attribution when used</li>
                    <li>• Contact us for custom screenshot requests</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Product Information</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Refer to the product as "SEO AI Pro"</li>
                    <li>• Use the latest version information</li>
                    <li>• Contact press team for pricing details</li>
                    <li>• Link to www.seoaipro.com when possible</li>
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