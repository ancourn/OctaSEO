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
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  Plus,
  Edit,
  Trash2,
  Filter,
  Search,
  RefreshCw,
  Download as DownloadIcon
} from 'lucide-react';

interface TypeformIntegration {
  id: string;
  name: string;
  description: string;
  type: 'survey' | 'feedback' | 'nps' | 'interview';
  status: 'draft' | 'active' | 'paused';
  responses: number;
  completionRate: number;
  lastModified: string;
  embedCode: string;
  questions: Question[];
}

interface Question {
  id: string;
  type: 'multiple-choice' | 'text' | 'rating' | 'nps' | 'yes-no';
  question: string;
  required: boolean;
  options?: string[];
}

interface FeedbackPrompt {
  id: string;
  title: string;
  message: string;
  trigger: string;
  timing: string;
  audience: string;
  status: 'active' | 'paused' | 'draft';
  responses: number;
  conversionRate: number;
}

interface FeedbackAnalytics {
  totalResponses: number;
  averageRating: number;
  responseRate: number;
  topIssues: string[];
  featureRequests: string[];
  satisfactionScore: number;
}

export function FeedbackSystemManager() {
  const [selectedForm, setSelectedForm] = useState<string>('user-satisfaction');
  const [customPrompt, setCustomPrompt] = useState({
    title: '',
    message: '',
    trigger: '',
    timing: '',
    audience: ''
  });

  const typeformIntegrations: TypeformIntegration[] = [
    {
      id: 'user-satisfaction',
      name: 'User Satisfaction Survey',
      description: 'Comprehensive survey to measure user satisfaction and gather feedback',
      type: 'survey',
      status: 'active',
      responses: 1247,
      completionRate: 78.5,
      lastModified: '2024-02-15',
      embedCode: `<div data-tf-widget="user-satisfaction" data-tf-opacity="100" data-tf-iframe-props="title" data-tf-transitive-search-params data-tf-disable-focus data-tf-medium="snippet" style="width:100%;height:500px;"></div><script src="//embed.typeform.com/next/embed.js"></script>`,
      questions: [
        {
          id: 'q1',
          type: 'nps',
          question: 'How likely are you to recommend SEO AI Pro to a friend or colleague?',
          required: true
        },
        {
          id: 'q2',
          type: 'rating',
          question: 'How would you rate your overall satisfaction with SEO AI Pro?',
          required: true
        },
        {
          id: 'q3',
          type: 'multiple-choice',
          question: 'Which features do you find most valuable?',
          required: true,
          options: ['AI Analysis', 'Competitive Intelligence', 'Keyword Research', 'Technical SEO', 'Reporting']
        },
        {
          id: 'q4',
          type: 'text',
          question: 'What do you like most about SEO AI Pro?',
          required: false
        },
        {
          id: 'q5',
          type: 'text',
          question: 'What could we improve?',
          required: false
        },
        {
          id: 'q6',
          type: 'multiple-choice',
          question: 'How long have you been using SEO AI Pro?',
          required: true,
          options: ['Less than 1 month', '1-3 months', '3-6 months', '6+ months']
        }
      ]
    },
    {
      id: 'feature-feedback',
      name: 'Feature Feedback Form',
      description: 'Collect feedback on specific features and new feature requests',
      type: 'feedback',
      status: 'active',
      responses: 892,
      completionRate: 65.2,
      lastModified: '2024-02-10',
      embedCode: `<div data-tf-widget="feature-feedback" data-tf-opacity="100" data-tf-iframe-props="title" data-tf-transitive-search-params data-tf-disable-focus data-tf-medium="snippet" style="width:100%;height:400px;"></div><script src="//embed.typeform.com/next/embed.js"></script>`,
      questions: [
        {
          id: 'q1',
          type: 'multiple-choice',
          question: 'Which feature are you providing feedback on?',
          required: true,
          options: ['AI Analysis', 'Competitive Intelligence', 'Keyword Research', 'Technical SEO', 'User Interface', 'Reporting']
        },
        {
          id: 'q2',
          type: 'rating',
          question: 'How would you rate this feature?',
          required: true
        },
        {
          id: 'q3',
          type: 'yes-no',
          question: 'Is this feature easy to use?',
          required: true
        },
        {
          id: 'q4',
          type: 'text',
          question: 'What do you like about this feature?',
          required: false
        },
        {
          id: 'q5',
          type: 'text',
          question: 'What improvements would you suggest?',
          required: false
        }
      ]
    },
    {
      id: 'nps-survey',
      name: 'NPS Survey',
      description: 'Net Promoter Score survey to measure user loyalty and satisfaction',
      type: 'nps',
      status: 'active',
      responses: 2156,
      completionRate: 82.1,
      lastModified: '2024-02-12',
      embedCode: `<div data-tf-widget="nps-survey" data-tf-opacity="100" data-tf-iframe-props="title" data-tf-transitive-search-params data-tf-disable-focus data-tf-medium="snippet" style="width:100%;height:300px;"></div><script src="//embed.typeform.com/next/embed.js"></script>`,
      questions: [
        {
          id: 'q1',
          type: 'nps',
          question: 'How likely are you to recommend SEO AI Pro to a friend or colleague?',
          required: true
        },
        {
          id: 'q2',
          type: 'text',
          question: 'What is the main reason for your score?',
          required: false
        }
      ]
    },
    {
      id: 'user-interview',
      name: 'User Interview Request',
      description: 'Form to request user interviews for deeper feedback and research',
      type: 'interview',
      status: 'draft',
      responses: 45,
      completionRate: 91.3,
      lastModified: '2024-02-08',
      embedCode: `<div data-tf-widget="user-interview" data-tf-opacity="100" data-tf-iframe-props="title" data-tf-transitive-search-params data-tf-disable-focus data-tf-medium="snippet" style="width:100%;height:350px;"></div><script src="//embed.typeform.com/next/embed.js"></script>`,
      questions: [
        {
          id: 'q1',
          type: 'multiple-choice',
          question: 'What type of user interview are you interested in?',
          required: true,
          options: ['Usability Test', 'Feature Feedback', 'Strategic Discussion', 'Case Study']
        },
        {
          id: 'q2',
          type: 'multiple-choice',
          question: 'How long have you been using SEO AI Pro?',
          required: true,
          options: ['Less than 1 month', '1-3 months', '3-6 months', '6+ months']
        },
        {
          id: 'q3',
          type: 'text',
          question: 'What would you like to discuss in the interview?',
          required: true
        },
        {
          id: 'q4',
          type: 'multiple-choice',
          question: 'Preferred interview format?',
          required: true,
          options: ['Video Call', 'Phone Call', 'In-person', 'Written Feedback']
        },
        {
          id: 'q5',
          type: 'text',
          question: 'Your availability and contact information',
          required: true
        }
      ]
    }
  ];

  const feedbackPrompts: FeedbackPrompt[] = [
    {
      id: 'post-analysis',
      title: 'How was your analysis experience?',
      message: 'We\'d love to hear about your experience with the SEO analysis you just completed.',
      trigger: 'After user completes analysis',
      timing: 'Immediately after analysis',
      audience: 'All users',
      status: 'active',
      responses: 3421,
      conversionRate: 12.4
    },
    {
      id: 'feature-discovery',
      title: 'Discover new features',
      message: 'Did you know we have new features that might help with your SEO goals?',
      trigger: 'User hasn\'t used key features',
      timing: '3 days after signup',
      audience: 'New users',
      status: 'active',
      responses: 892,
      conversionRate: 8.7
    },
    {
      id: 'milestone-celebration',
      title: 'Congratulations on your milestone!',
      message: 'You\'ve achieved a great milestone! We\'d love to hear about your success.',
      trigger: 'User achieves milestone (10 analyses, score improvement)',
      timing: 'When milestone is achieved',
      audience: 'Active users',
      status: 'active',
      responses: 234,
      conversionRate: 15.2
    },
    {
      id: 'win-back',
      title: 'We miss you! How can we help?',
      message: 'We noticed you haven\'t used SEO AI Pro in a while. Is there anything we can help with?',
      trigger: 'User inactive for 14 days',
      timing: '14 days of inactivity',
      audience: 'Inactive users',
      status: 'paused',
      responses: 156,
      conversionRate: 6.8
    }
  ];

  const feedbackAnalytics: FeedbackAnalytics = {
    totalResponses: 4335,
    averageRating: 4.2,
    responseRate: 14.8,
    topIssues: [
      'User interface could be more intuitive',
      'Some features are hard to discover',
      'Loading times could be faster',
      'More integration options needed'
    ],
    featureRequests: [
      'Mobile app',
      'API access',
      'Team collaboration features',
      'Advanced reporting',
      'Google Search Console integration'
    ],
    satisfactionScore: 82
  };

  const selectedFormData = typeformIntegrations.find(form => form.id === selectedForm);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Feedback System Manager</h2>
        <p className="text-muted-foreground">
          Manage Typeform integrations, feedback prompts, and user feedback loops
        </p>
      </div>

      <Tabs defaultValue="forms" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="forms">Typeform Forms</TabsTrigger>
          <TabsTrigger value="prompts">In-App Prompts</TabsTrigger>
          <TabsTrigger value="analytics">Feedback Analytics</TabsTrigger>
          <TabsTrigger value="automation">Automation Rules</TabsTrigger>
        </TabsList>

        <TabsContent value="forms" className="space-y-6">
          {/* Forms Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {typeformIntegrations.map((form) => (
              <Card key={form.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{form.name}</CardTitle>
                    <Badge variant={form.status === 'active' ? 'default' : 'secondary'}>
                      {form.status}
                    </Badge>
                  </div>
                  <CardDescription>{form.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm">
                      <div className="flex items-center justify-between">
                        <span>Type:</span>
                        <Badge variant="outline">{form.type}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Responses:</span>
                        <span>{form.responses.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Completion:</span>
                        <span>{form.completionRate}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Questions:</span>
                        <span>{form.questions.length}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => setSelectedForm(form.id)}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Form Details */}
          {selectedFormData && (
            <div className="space-y-6">
              {/* Form Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">{selectedFormData.name}</CardTitle>
                      <CardDescription>{selectedFormData.description}</CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={selectedFormData.status === 'active' ? 'default' : 'secondary'}>
                        {selectedFormData.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedFormData.responses.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Responses</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedFormData.completionRate}%</div>
                      <div className="text-sm text-muted-foreground">Completion</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedFormData.questions.length}</div>
                      <div className="text-sm text-muted-foreground">Questions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedFormData.type}</div>
                      <div className="text-sm text-muted-foreground">Type</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Questions */}
              <Card>
                <CardHeader>
                  <CardTitle>Form Questions</CardTitle>
                  <CardDescription>Review and manage form questions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedFormData.questions.map((question, index) => (
                      <div key={question.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">Q{index + 1}</span>
                            <Badge variant="outline">{question.type}</Badge>
                            {question.required && <Badge variant="destructive" className="text-xs">Required</Badge>}
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{question.question}</p>
                        {question.options && (
                          <div className="space-y-1">
                            <div className="text-xs font-medium text-muted-foreground">Options:</div>
                            <div className="flex flex-wrap gap-1">
                              {question.options.map((option, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">
                                  {option}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Embed Code */}
              <Card>
                <CardHeader>
                  <CardTitle>Embed Code</CardTitle>
                  <CardDescription>Copy this code to embed the form in your application</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Textarea 
                      value={selectedFormData.embedCode} 
                      rows={6}
                      readOnly
                      className="font-mono text-sm"
                    />
                    <div className="flex space-x-2">
                      <Button onClick={() => copyToClipboard(selectedFormData.embedCode)}>
                        <Copy className="w-4 h-4 mr-1" />
                        Copy Code
                      </Button>
                      <Button variant="outline">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Preview Form
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="prompts" className="space-y-6">
          {/* Prompts Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {feedbackPrompts.map((prompt) => (
              <Card key={prompt.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{prompt.title}</CardTitle>
                    <Badge variant={prompt.status === 'active' ? 'default' : 'secondary'}>
                      {prompt.status}
                    </Badge>
                  </div>
                  <CardDescription>{prompt.message}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm">
                      <div className="flex items-center justify-between">
                        <span>Trigger:</span>
                        <Badge variant="outline">{prompt.trigger}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Timing:</span>
                        <Badge variant="outline">{prompt.timing}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Audience:</span>
                        <Badge variant="outline">{prompt.audience}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Responses:</span>
                        <span>{prompt.responses}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Conversion:</span>
                        <span>{prompt.conversionRate}%</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCustomPrompt({
                          title: prompt.title,
                          message: prompt.message,
                          trigger: prompt.trigger,
                          timing: prompt.timing,
                          audience: prompt.audience
                        })}
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        {prompt.status === 'active' ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
                        {prompt.status === 'active' ? 'Pause' : 'Activate'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Create New Prompt */}
          <Card>
            <CardHeader>
              <CardTitle>Create New Feedback Prompt</CardTitle>
              <CardDescription>Design in-app feedback prompts for users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Prompt Title</label>
                    <Input 
                      value={customPrompt.title} 
                      onChange={(e) => setCustomPrompt({...customPrompt, title: e.target.value})}
                      placeholder="Enter prompt title"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Audience</label>
                    <Select value={customPrompt.audience} onValueChange={(value) => setCustomPrompt({...customPrompt, audience: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select audience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="new">New Users</SelectItem>
                        <SelectItem value="active">Active Users</SelectItem>
                        <SelectItem value="inactive">Inactive Users</SelectItem>
                        <SelectItem value="power">Power Users</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Message</label>
                  <Textarea 
                    value={customPrompt.message} 
                    onChange={(e) => setCustomPrompt({...customPrompt, message: e.target.value})}
                    rows={3}
                    placeholder="Enter prompt message"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Trigger</label>
                    <Select value={customPrompt.trigger} onValueChange={(value) => setCustomPrompt({...customPrompt, trigger: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select trigger" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="analysis">After Analysis</SelectItem>
                        <SelectItem value="signup">After Signup</SelectItem>
                        <SelectItem value="milestone">After Milestone</SelectItem>
                        <SelectItem value="inactive">User Inactive</SelectItem>
                        <SelectItem value="feature">Feature Usage</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Timing</label>
                    <Input 
                      value={customPrompt.timing} 
                      onChange={(e) => setCustomPrompt({...customPrompt, timing: e.target.value})}
                      placeholder="e.g., Immediately, 24 hours after, 3 days after"
                    />
                  </div>
                </div>
                
                <Button>
                  <Plus className="w-4 h-4 mr-1" />
                  Create Prompt
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Analytics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Responses</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{feedbackAnalytics.totalResponses.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  +234 from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{feedbackAnalytics.averageRating}/5</div>
                <p className="text-xs text-muted-foreground">
                  +0.2 from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{feedbackAnalytics.responseRate}%</div>
                <p className="text-xs text-muted-foreground">
                  +1.2% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
                <ThumbsUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{feedbackAnalytics.satisfactionScore}/100</div>
                <p className="text-xs text-muted-foreground">
                  +3 points from last week
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Top Issues */}
          <Card>
            <CardHeader>
              <CardTitle>Top Issues & Feedback</CardTitle>
              <CardDescription>Most common issues mentioned in user feedback</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {feedbackAnalytics.topIssues.map((issue, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="text-red-600 text-xs font-bold">{index + 1}</span>
                      </div>
                      <span className="text-sm">{issue}</span>
                    </div>
                    <Badge variant="outline">Issue</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Feature Requests */}
          <Card>
            <CardHeader>
              <CardTitle>Top Feature Requests</CardTitle>
              <CardDescription>Most requested features from user feedback</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {feedbackAnalytics.featureRequests.map((request, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 text-xs font-bold">{index + 1}</span>
                      </div>
                      <span className="text-sm">{request}</span>
                    </div>
                    <Badge variant="outline">Request</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          {/* Automation Rules */}
          <Card>
            <CardHeader>
              <CardTitle>Feedback Automation Rules</CardTitle>
              <CardDescription>Automated actions based on feedback and user behavior</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: 'Negative Feedback Alert',
                    trigger: 'User provides low rating (1-2 stars)',
                    conditions: ['Rating is 1 or 2 stars', 'User has provided feedback'],
                    actions: ['Create support ticket', 'Notify customer success team', 'Follow up within 24 hours'],
                    status: 'active'
                  },
                  {
                    name: 'Feature Request Processing',
                    trigger: 'User submits feature request',
                    conditions: ['Feature request is submitted', 'Request is not duplicate'],
                    actions: ['Categorize request', 'Add to product roadmap', 'Notify user of receipt'],
                    status: 'active'
                  },
                  {
                    name: 'Positive Feedback Celebration',
                    trigger: 'User provides high rating (4-5 stars)',
                    conditions: ['Rating is 4 or 5 stars', 'User provides detailed feedback'],
                    actions: ['Send thank you email', 'Request testimonial', 'Offer referral bonus'],
                    status: 'active'
                  },
                  {
                    name: 'Inactive User Feedback',
                    trigger: 'User is inactive for 14 days',
                    conditions: ['No login for 14 days', 'Previous feedback provided'],
                    actions: ['Send win-back email', 'Offer special discount', 'Request feedback on inactivity'],
                    status: 'paused'
                  }
                ].map((rule, index) => (
                  <div key={index} className="border rounded-lg p-4">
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
                          {rule.conditions.map((condition, i) => (
                            <div key={i} className="text-sm text-muted-foreground flex items-center space-x-2">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                              <span>{condition}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm mb-2">Actions</h5>
                        <div className="space-y-1">
                          {rule.actions.map((action, i) => (
                            <div key={i} className="text-sm text-muted-foreground flex items-center space-x-2">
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
              <CardDescription>Set up automated feedback processing and responses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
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
                      <SelectItem value="low-rating">Low Rating (1-2 stars)</SelectItem>
                      <SelectItem value="high-rating">High Rating (4-5 stars)</SelectItem>
                      <SelectItem value="feature-request">Feature Request</SelectItem>
                      <SelectItem value="bug-report">Bug Report</SelectItem>
                      <SelectItem value="inactive-user">Inactive User</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Conditions</label>
                  <div className="space-y-2">
                    <Input placeholder="Condition 1" />
                    <Input placeholder="Condition 2" />
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-1" />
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
                      <Plus className="w-4 h-4 mr-1" />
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
      </Tabs>
    </div>
  );
}