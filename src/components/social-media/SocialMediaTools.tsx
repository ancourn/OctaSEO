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
  Share2, 
  Copy, 
  Download, 
  Image, 
  Video, 
  FileText, 
  FileEdit,
  Calendar,
  TrendingUp,
  Heart,
  MessageCircle,
  Send,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
  TikTok,
  Youtube,
  Hash,
  AtSign,
  Smile,
  Globe,
  BarChart3,
  Users,
  Star,
  Rocket,
  Zap,
  Target,
  Crown
} from 'lucide-react';

interface SocialPost {
  id: string;
  platform: string;
  content: string;
  hashtags: string[];
  mentions: string[];
  media: string[];
  scheduledFor: string;
  status: 'draft' | 'scheduled' | 'published';
  engagement: {
    likes: number;
    shares: number;
    comments: number;
    clicks: number;
  };
}

interface ContentTemplate {
  id: string;
  name: string;
  platform: string;
  content: string;
  hashtags: string[];
  mediaType: 'image' | 'video' | 'carousel' | 'none';
  bestTime: string;
  expectedEngagement: string;
}

export function SocialMediaTools() {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [newPost, setNewPost] = useState({
    platform: '',
    content: '',
    hashtags: '',
    mentions: '',
    scheduledFor: '',
  });
  const [selectedTemplate, setSelectedTemplate] = useState<ContentTemplate | null>(null);

  const contentTemplates: ContentTemplate[] = [
    {
      id: 'launch-teaser',
      name: 'Launch Teaser',
      platform: 'twitter',
      content: '🚀 Something big is coming to the world of SEO...\n\nAI-powered optimization that actually works. \n\nGet on the waitlist: {{link}}\n\n#SEO #AI #DigitalMarketing #Waitlist',
      hashtags: ['SEO', 'AI', 'DigitalMarketing', 'Waitlist'],
      mediaType: 'image',
      bestTime: '10:00 AM - 12:00 PM',
      expectedEngagement: 'High',
    },
    {
      id: 'feature-showcase',
      name: 'Feature Showcase',
      platform: 'linkedin',
      content: 'Revolutionizing SEO with AI: Our new platform analyzes your content in real-time and provides actionable insights to outrank competitors.\n\nKey features:\n• AI-powered content analysis\n• Competitive intelligence\n• Real-time optimization\n• Advanced keyword research\n\nEarly adopters are seeing 40%+ increases in organic traffic. Join the beta: {{link}}\n\n#SEO #AI #Marketing #ContentStrategy',
      hashtags: ['SEO', 'AI', 'Marketing', 'ContentStrategy'],
      mediaType: 'carousel',
      bestTime: '8:00 AM - 10:00 AM',
      expectedEngagement: 'Medium-High',
    },
    {
      id: 'success-story',
      name: 'Success Story',
      platform: 'instagram',
      content: 'Real results from real users 📈\n\n"SEO AI Pro helped me increase my organic traffic by 45% in just 2 months!" - Sarah, Marketing Director\n\nTransform your SEO strategy with AI-powered insights. Link in bio! ✨\n\n#SEOSuccess #DigitalMarketing #AI #MarketingTips',
      hashtags: ['SEOSuccess', 'DigitalMarketing', 'AI', 'MarketingTips'],
      mediaType: 'image',
      bestTime: '6:00 PM - 8:00 PM',
      expectedEngagement: 'High',
    },
    {
      id: 'behind-the-scenes',
      name: 'Behind the Scenes',
      platform: 'tiktok',
      content: 'Behind the scenes of building the future of SEO! 🤖✨\n\nWatch how our AI analyzes content and provides optimization suggestions in seconds. \n\nJoin the waitlist to be the first to try it! #SEO #AI #Tech #Marketing',
      hashtags: ['SEO', 'AI', 'Tech', 'Marketing'],
      mediaType: 'video',
      bestTime: '7:00 PM - 9:00 PM',
      expectedEngagement: 'Very High',
    },
    {
      id: 'educational-content',
      name: 'Educational Content',
      platform: 'youtube',
      content: 'How AI is Changing SEO Forever - Complete Guide\n\nIn this video, we explore:\n• The current state of SEO\n• How AI is transforming optimization\n• Real-world case studies\n• Future trends to watch\n\nDon\'t forget to subscribe and join our waitlist for early access! {{link}}\n\n#SEO #AI #DigitalMarketing #ContentMarketing',
      hashtags: ['SEO', 'AI', 'DigitalMarketing', 'ContentMarketing'],
      mediaType: 'video',
      bestTime: '2:00 PM - 4:00 PM',
      expectedEngagement: 'Medium',
    },
    {
      id: 'announcement',
      name: 'Launch Announcement',
      platform: 'facebook',
      content: '🎉 IT\'S LIVE! SEO AI Pro is now available to everyone!\n\nAfter months of development and beta testing with thousands of users, we\'re excited to launch the future of SEO optimization.\n\n🚀 Launch Special: 50% off your first 3 months!\n\nWhat makes SEO AI Pro different:\n• Real-time AI analysis\n• Competitive intelligence\n• Actionable recommendations\n• Proven results (40%+ traffic increase)\n\nReady to transform your SEO strategy? Click here to get started: {{link}}\n\nShare this post and tag a friend who needs better SEO! 👇\n\n#SEOLaunch #AI #Marketing #DigitalMarketing #SEOTools',
      hashtags: ['SEOLaunch', 'AI', 'Marketing', 'DigitalMarketing', 'SEOTools'],
      mediaType: 'image',
      bestTime: '9:00 AM - 11:00 AM',
      expectedEngagement: 'High',
    },
  ];

  const platformStats = [
    { platform: 'Twitter', followers: '2.4K', engagement: '4.2%', posts: 45 },
    { platform: 'LinkedIn', followers: '1.8K', engagement: '6.8%', posts: 32 },
    { platform: 'Instagram', followers: '3.1K', engagement: '5.1%', posts: 28 },
    { platform: 'Facebook', followers: '892', engagement: '3.9%', posts: 19 },
    { platform: 'TikTok', followers: '1.2K', engagement: '8.4%', posts: 12 },
    { platform: 'YouTube', subscribers: '543', engagement: '12.3%', videos: 8 },
  ];

  const contentIdeas = [
    {
      title: 'AI SEO Tips',
      description: 'Quick tips for using AI in SEO',
      platforms: ['Twitter', 'LinkedIn', 'Instagram'],
      frequency: 'Daily',
    },
    {
      title: 'Case Studies',
      description: 'Success stories from beta users',
      platforms: ['LinkedIn', 'Facebook', 'YouTube'],
      frequency: 'Weekly',
    },
    {
      title: 'Behind the Scenes',
      description: 'Development updates and team insights',
      platforms: ['Instagram', 'TikTok', 'Stories'],
      frequency: 'Bi-weekly',
    },
    {
      title: 'Educational Content',
      description: 'In-depth SEO tutorials and guides',
      platforms: ['YouTube', 'LinkedIn', 'Blog'],
      frequency: 'Weekly',
    },
    {
      title: 'Industry News',
      description: 'Latest SEO and AI industry updates',
      platforms: ['Twitter', 'LinkedIn'],
      frequency: 'Daily',
    },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const schedulePost = () => {
    if (!newPost.platform || !newPost.content) return;

    const post: SocialPost = {
      id: `post_${Date.now()}`,
      platform: newPost.platform,
      content: newPost.content,
      hashtags: newPost.hashtags.split(',').map(tag => tag.trim()).filter(tag => tag),
      mentions: newPost.mentions.split(',').map(tag => tag.trim()).filter(tag => tag),
      media: [],
      scheduledFor: newPost.scheduledFor,
      status: 'scheduled',
      engagement: { likes: 0, shares: 0, comments: 0, clicks: 0 },
    };

    setPosts([...posts, post]);
    setNewPost({ platform: '', content: '', hashtags: '', mentions: '', scheduledFor: '' });
  };

  const getPlatformIcon = (platform: string) => {
    const icons: Record<string, any> = {
      twitter: Twitter,
      linkedin: Linkedin,
      facebook: Facebook,
      instagram: Instagram,
      tiktok: TikTok,
      youtube: Youtube,
    };
    return icons[platform.toLowerCase()] || Globe;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Social Media Tools</h2>
        <p className="text-muted-foreground">
          Create, schedule, and analyze social media content for your launch
        </p>
      </div>

      <Tabs defaultValue="content" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="content">Content Creation</TabsTrigger>
          <TabsTrigger value="scheduler">Post Scheduler</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="strategy">Content Strategy</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-6">
          {/* Platform Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {platformStats.map((stat, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.platform}</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.followers}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.engagement} engagement
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Content Templates */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Content Templates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {contentTemplates.map((template) => {
                const Icon = getPlatformIcon(template.platform);
                return (
                  <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Icon className="w-5 h-5" />
                          <CardTitle className="text-lg">{template.name}</CardTitle>
                        </div>
                        <Badge variant="outline">{template.platform}</Badge>
                      </div>
                      <CardDescription>{template.expectedEngagement} engagement</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="text-sm text-muted-foreground line-clamp-3">
                          {template.content}
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-1">
                            <Hash className="w-3 h-3" />
                            <span>{template.hashtags.length} hashtags</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Image className="w-3 h-3" alt="Hashtag icon" />
                            <span>{template.mediaType}</span>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => setSelectedTemplate(template)}
                        >
                          Use Template
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Template Editor */}
          {selectedTemplate && (
            <Card>
              <CardHeader>
                <CardTitle>Customize Template</CardTitle>
                <CardDescription>Edit the content for your needs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Platform</label>
                    <Select value={selectedTemplate.platform} disabled>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Best Time to Post</label>
                    <Input value={selectedTemplate.bestTime} disabled />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Content</label>
                  <Textarea 
                    value={selectedTemplate.content} 
                    onChange={(e) => setSelectedTemplate({...selectedTemplate, content: e.target.value})}
                    rows={8}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Hashtags</label>
                  <Input 
                    value={selectedTemplate.hashtags.join(', ')} 
                    onChange={(e) => setSelectedTemplate({
                      ...selectedTemplate, 
                      hashtags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                    })}
                  />
                </div>

                <div className="flex space-x-2">
                  <Button onClick={() => copyToClipboard(selectedTemplate.content)}>
                    <Copy className="w-4 h-4 mr-1" />
                    Copy Content
                  </Button>
                  <Button variant="outline" onClick={() => setNewPost({
                    platform: selectedTemplate.platform,
                    content: selectedTemplate.content,
                    hashtags: selectedTemplate.hashtags.join(', '),
                    mentions: '',
                    scheduledFor: '',
                  })}>
                    <Send className="w-4 h-4 mr-1" />
                    Schedule Post
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="scheduler" className="space-y-6">
          {/* Create New Post */}
          <Card>
            <CardHeader>
              <CardTitle>Schedule New Post</CardTitle>
              <CardDescription>Create and schedule social media posts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Platform</label>
                  <Select value={newPost.platform} onValueChange={(value) => setNewPost({...newPost, platform: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="twitter">Twitter</SelectItem>
                      <SelectItem value="linkedin">LinkedIn</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Schedule For</label>
                  <Input 
                    type="datetime-local" 
                    value={newPost.scheduledFor}
                    onChange={(e) => setNewPost({...newPost, scheduledFor: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Content</label>
                <Textarea 
                  value={newPost.content}
                  onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  rows={6}
                  placeholder="What do you want to share?"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Hashtags (comma-separated)</label>
                  <Input 
                    value={newPost.hashtags}
                    onChange={(e) => setNewPost({...newPost, hashtags: e.target.value})}
                    placeholder="SEO, AI, Marketing"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Mentions (comma-separated)</label>
                  <Input 
                    value={newPost.mentions}
                    onChange={(e) => setNewPost({...newPost, mentions: e.target.value})}
                    placeholder="@username, @company"
                  />
                </div>
              </div>

              <Button onClick={schedulePost} disabled={!newPost.platform || !newPost.content}>
                <Calendar className="w-4 h-4 mr-1" />
                Schedule Post
              </Button>
            </CardContent>
          </Card>

          {/* Scheduled Posts */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Scheduled Posts</h3>
            {posts.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No posts scheduled yet</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {posts.map((post) => {
                  const Icon = getPlatformIcon(post.platform);
                  return (
                    <Card key={post.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-3">
                            <Icon className="w-5 h-5 mt-1" />
                            <div className="flex-1">
                              <div className="font-medium">{post.platform}</div>
                              <div className="text-sm text-muted-foreground mb-2">
                                Scheduled for {new Date(post.scheduledFor).toLocaleString()}
                              </div>
                              <div className="text-sm mb-2">{post.content}</div>
                              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                                <div className="flex items-center space-x-1">
                                  <Hash className="w-3 h-3" />
                                  <span>{post.hashtags.length} hashtags</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <AtSign className="w-3 h-3" />
                                  <span>{post.mentions.length} mentions</span>
                                </div>
                                <Badge variant="outline">{post.status}</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <FileEdit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <p className="text-xs text-muted-foreground">
                  +23 from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Engagement</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12.4K</div>
                <p className="text-xs text-muted-foreground">
                  +18% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Clicks</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3.2K</div>
                <p className="text-xs text-muted-foreground">
                  +45% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8.7%</div>
                <p className="text-xs text-muted-foreground">
                  +2.1% from last month
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Platform Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Performance</CardTitle>
              <CardDescription>Engagement metrics by platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {platformStats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getPlatformIcon(stat.platform) && (
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                          {React.createElement(getPlatformIcon(stat.platform), { className: "w-4 h-4" })}
                        </div>
                      )}
                      <div>
                        <div className="font-medium">{stat.platform}</div>
                        <div className="text-sm text-muted-foreground">{stat.posts} posts</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div>
                        <div className="font-medium">{stat.followers}</div>
                        <div className="text-muted-foreground">Followers</div>
                      </div>
                      <div>
                        <div className="font-medium">{stat.engagement}</div>
                        <div className="text-muted-foreground">Engagement</div>
                      </div>
                      <Badge variant="outline">
                        {parseFloat(stat.engagement) > 5 ? 'High' : 'Medium'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="strategy" className="space-y-6">
          {/* Content Strategy Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Content Pillars</CardTitle>
                <CardDescription>Key themes for your social media content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>AI Technology & Innovation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>SEO Best Practices & Tips</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>Customer Success Stories</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>Industry News & Trends</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span>Behind the Scenes</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Posting Frequency</CardTitle>
                <CardDescription>Recommended posting schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Twitter</span>
                    <Badge variant="secondary">3-5 posts/day</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>LinkedIn</span>
                    <Badge variant="secondary">1 post/day</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Instagram</span>
                    <Badge variant="secondary">1 post/day</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Facebook</span>
                    <Badge variant="secondary">3-5 posts/week</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>TikTok</span>
                    <Badge variant="secondary">3-4 posts/week</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>YouTube</span>
                    <Badge variant="secondary">1 video/week</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content Ideas */}
          <Card>
            <CardHeader>
              <CardTitle>Content Ideas & Themes</CardTitle>
              <CardDescription>Planned content series and themes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contentIdeas.map((idea, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{idea.title}</h4>
                      <Badge variant="outline">{idea.frequency}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{idea.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {idea.platforms.map((platform) => (
                        <Badge key={platform} variant="secondary" className="text-xs">
                          {platform}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Best Practices */}
          <Card>
            <CardHeader>
              <CardTitle>Social Media Best Practices</CardTitle>
              <CardDescription>Proven strategies for maximum engagement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Timing & Frequency</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Post during peak engagement hours</li>
                    <li>• Maintain consistent posting schedule</li>
                    <li>• Use analytics to find optimal times</li>
                    <li>• Adjust frequency based on platform</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Content Quality</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Focus on value and education</li>
                    <li>• Use high-quality visuals</li>
                    <li>• Include clear calls-to-action</li>
                    <li>• Engage with comments and messages</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Hashtags & Mentions</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Use relevant, trending hashtags</li>
                    <li>• Create branded hashtags</li>
                    <li>• Tag industry influencers</li>
                    <li>• Research competitor hashtags</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Engagement</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Respond to comments quickly</li>
                    <li>• Ask questions to encourage interaction</li>
                    <li>• Run polls and surveys</li>
                    <li>• Share user-generated content</li>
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