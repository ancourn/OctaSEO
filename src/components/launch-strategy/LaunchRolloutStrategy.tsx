'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, 
  Users, 
  TrendingUp, 
  Target, 
  Rocket, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Zap,
  Globe,
  BarChart3,
  Mail,
  MessageSquare,
  Star,
  Award,
  ExternalLink,
  Copy,
  Download
} from 'lucide-react';

interface RolloutPhase {
  id: string;
  name: string;
  duration: string;
  startDate: string;
  status: 'planned' | 'in-progress' | 'completed' | 'delayed';
  targetUsers: number;
  actualUsers?: number;
  keyObjectives: string[];
  successMetrics: {
    metric: string;
    target: string;
    current?: string;
  }[];
  risks: string[];
  dependencies: string[];
  tasks: {
    id: string;
    title: string;
    status: 'pending' | 'in-progress' | 'completed';
    owner: string;
    dueDate: string;
  }[];
}

interface LaunchChannel {
  name: string;
  platform: string;
  launchDate: string;
  status: 'planned' | 'ready' | 'launched';
  targetAudience: string;
  expectedReach: string;
  assets: string[];
  preparation: number; // 0-100
}

export function LaunchRolloutStrategy() {
  const [selectedPhase, setSelectedPhase] = useState<string>('phase-1');

  const rolloutPhases: RolloutPhase[] = [
    {
      id: 'phase-1',
      name: 'Alpha Testing',
      duration: '2 weeks',
      startDate: '2024-01-15',
      status: 'completed',
      targetUsers: 50,
      actualUsers: 47,
      keyObjectives: [
        'Core functionality validation',
        'Bug identification and fixing',
        'User feedback collection',
        'Performance optimization'
      ],
      successMetrics: [
        { metric: 'Bug Resolution Rate', target: '95%', current: '97%' },
        { metric: 'User Satisfaction', target: '4.0/5', current: '4.2/5' },
        { metric: 'Performance Score', target: '90/100', current: '92/100' }
      ],
      risks: [
        'Limited user feedback sample',
        'Edge cases not discovered',
        'Performance issues under load'
      ],
      dependencies: [
        'Core development complete',
        'Initial testing suite',
        'Feedback collection system'
      ],
      tasks: [
        { id: 'alpha-1', title: 'Select alpha testers', status: 'completed', owner: 'Product Team', dueDate: '2024-01-10' },
        { id: 'alpha-2', title: 'Deploy alpha version', status: 'completed', owner: 'Dev Team', dueDate: '2024-01-15' },
        { id: 'alpha-3', title: 'Collect and analyze feedback', status: 'completed', owner: 'UX Team', dueDate: '2024-01-29' }
      ]
    },
    {
      id: 'phase-2',
      name: 'Beta Launch',
      duration: '4 weeks',
      startDate: '2024-02-01',
      status: 'in-progress',
      targetUsers: 2000,
      actualUsers: 1847,
      keyObjectives: [
        'Scale testing to larger user base',
        'Validate pricing model',
        'Test customer support workflows',
        'Gather testimonials and case studies'
      ],
      successMetrics: [
        { metric: 'Beta Signups', target: '2000', current: '1847' },
        { metric: 'Activation Rate', target: '75%', current: '82%' },
        { metric: 'Weekly Active Users', target: '60%', current: '67%' },
        { metric: 'Support Response Time', target: '<24h', current: '18h' }
      ],
      risks: [
        'Server scalability issues',
        'User onboarding friction',
        'Feature adoption below expectations'
      ],
      dependencies: [
        'Alpha phase complete',
        'Infrastructure scaling',
        'Support team training'
      ],
      tasks: [
        { id: 'beta-1', title: 'Open beta waitlist', status: 'completed', owner: 'Marketing', dueDate: '2024-01-25' },
        { id: 'beta-2', title: 'Scale infrastructure', status: 'completed', owner: 'DevOps', dueDate: '2024-01-30' },
        { id: 'beta-3', title: 'Onboard first 1000 users', status: 'completed', owner: 'Success Team', dueDate: '2024-02-10' },
        { id: 'beta-4', title: 'Collect testimonials', status: 'in-progress', owner: 'Marketing', dueDate: '2024-02-25' }
      ]
    },
    {
      id: 'phase-3',
      name: 'Public Launch',
      duration: '2 weeks',
      startDate: '2024-03-01',
      status: 'planned',
      targetUsers: 10000,
      keyObjectives: [
        'Generate significant user acquisition',
        'Establish market presence',
        'Drive media coverage',
        'Validate product-market fit'
      ],
      successMetrics: [
        { metric: 'Launch Day Signups', target: '5000' },
        { metric: 'First Week Retention', target: '40%' },
        { metric: 'Media Mentions', target: '20+' },
        { metric: 'Social Media Reach', target: '100K+' }
      ],
      risks: [
        'Server overload on launch day',
        'Negative press coverage',
        'Competitor counter-moves',
        'Payment processing issues'
      ],
      dependencies: [
        'Beta phase complete',
        'Marketing assets ready',
        'PR outreach initiated',
        'Support team scaled'
      ],
      tasks: [
        { id: 'public-1', title: 'Finalize launch assets', status: 'in-progress', owner: 'Design Team', dueDate: '2024-02-20' },
        { id: 'public-2', title: 'Prepare press outreach', status: 'pending', owner: 'PR Team', dueDate: '2024-02-25' },
        { id: 'public-3', title: 'Scale customer support', status: 'pending', owner: 'Support Lead', dueDate: '2024-02-28' },
        { id: 'public-4', title: 'Execute launch day plan', status: 'pending', owner: 'Launch Team', dueDate: '2024-03-01' }
      ]
    },
    {
      id: 'phase-4',
      name: 'Growth Phase',
      duration: '8 weeks',
      startDate: '2024-03-15',
      status: 'planned',
      targetUsers: 50000,
      keyObjectives: [
        'Sustain growth momentum',
        'Optimize conversion funnel',
        'Expand feature set based on feedback',
        'Build community and advocacy'
      ],
      successMetrics: [
        { metric: 'Monthly Growth Rate', target: '30%' },
        { metric: 'Conversion Rate', target: '5%' },
        { metric: 'Customer Lifetime Value', target: '$500' },
        { metric: 'Net Promoter Score', target: '50' }
      ],
      risks: [
        'Growth plateau',
        'Churn rate increase',
        'Feature development delays',
        'Market saturation'
      ],
      dependencies: [
        'Public launch successful',
        'Analytics infrastructure',
        'Product roadmap prioritized'
      ],
      tasks: [
        { id: 'growth-1', title: 'Analyze launch data', status: 'pending', owner: 'Analytics Team', dueDate: '2024-03-10' },
        { id: 'growth-2', title: 'Optimize onboarding', status: 'pending', owner: 'Product Team', dueDate: '2024-03-20' },
        { id: 'growth-3', title: 'Launch referral program', status: 'pending', owner: 'Growth Team', dueDate: '2024-03-25' },
        { id: 'growth-4', title: 'Scale marketing efforts', status: 'pending', owner: 'Marketing Team', dueDate: '2024-04-01' }
      ]
    }
  ];

  const launchChannels: LaunchChannel[] = [
    {
      name: 'Product Hunt Launch',
      platform: 'Product Hunt',
      launchDate: '2024-03-01',
      status: 'ready',
      targetAudience: 'Early adopters, tech enthusiasts',
      expectedReach: '50K+ views',
      assets: ['Product images', 'Demo video', 'Launch copy', 'Comment responses'],
      preparation: 90
    },
    {
      name: 'Hacker News',
      platform: 'Hacker News',
      launchDate: '2024-03-02',
      status: 'ready',
      targetAudience: 'Developers, tech professionals',
      expectedReach: '100K+ views',
      assets: ['Technical post', 'GitHub links', 'Demo access', 'AMA preparation'],
      preparation: 85
    },
    {
      name: 'Reddit r/SEO',
      platform: 'Reddit',
      launchDate: '2024-03-03',
      status: 'planned',
      targetAudience: 'SEO professionals, marketers',
      expectedReach: '25K+ views',
      assets: ['Case study', 'Special offer', 'Proof of results', 'Engagement plan'],
      preparation: 70
    },
    {
      name: 'Reddit r/SaaS',
      platform: 'Reddit',
      launchDate: '2024-03-04',
      status: 'planned',
      targetAudience: 'SaaS founders, product managers',
      expectedReach: '15K+ views',
      assets: ['Launch story', 'Metrics dashboard', 'Pricing strategy', 'Q&A prep'],
      preparation: 60
    },
    {
      name: 'Twitter Campaign',
      platform: 'Twitter',
      launchDate: '2024-03-01',
      status: 'ready',
      targetAudience: 'General tech audience',
      expectedReach: '200K+ impressions',
      assets: ['Tweet threads', 'Visual content', 'Influencer outreach', 'Hashtag strategy'],
      preparation: 95
    },
    {
      name: 'LinkedIn Campaign',
      platform: 'LinkedIn',
      launchDate: '2024-03-01',
      status: 'ready',
      targetAudience: 'Business professionals, decision makers',
      expectedReach: '75K+ impressions',
      assets: ['Company posts', 'Employee advocacy', 'Article content', 'Video content'],
      preparation: 80
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-blue-500';
      case 'ready': return 'bg-yellow-500';
      case 'planned': return 'bg-gray-500';
      case 'delayed': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'in-progress': return <Clock className="w-4 h-4" />;
      case 'ready': return <Zap className="w-4 h-4" />;
      case 'planned': return <Target className="w-4 h-4" />;
      case 'delayed': return <AlertTriangle className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  const calculatePhaseProgress = (phase: RolloutPhase) => {
    const completedTasks = phase.tasks.filter(task => task.status === 'completed').length;
    return (completedTasks / phase.tasks.length) * 100;
  };

  const selectedPhaseData = rolloutPhases.find(phase => phase.id === selectedPhase);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Launch Rollout Strategy</h2>
        <p className="text-muted-foreground">
          Phased approach to ensure successful product launch and sustainable growth
        </p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="phases">Phases</TabsTrigger>
          <TabsTrigger value="channels">Launch Channels</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Rollout Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Rollout Progress</CardTitle>
              <CardDescription>Overall launch phase progression</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm text-muted-foreground">45% Complete</span>
                </div>
                <Progress value={45} className="w-full" />
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {rolloutPhases.map((phase, index) => (
                    <div key={phase.id} className="text-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                        getStatusColor(phase.status)
                      }`}>
                        {getStatusIcon(phase.status)}
                      </div>
                      <div className="font-medium text-sm">{phase.name}</div>
                      <div className="text-xs text-muted-foreground">{phase.duration}</div>
                      <div className="text-xs text-muted-foreground">
                        {phase.actualUsers ? `${phase.actualUsers}/${phase.targetUsers}` : `${phase.targetUsers} target`}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,894</div>
                <p className="text-xs text-muted-foreground">
                  +127 from yesterday
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">67%</div>
                <p className="text-xs text-muted-foreground">
                  +5% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Launch Readiness</CardTitle>
                <Rocket className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">78%</div>
                <p className="text-xs text-muted-foreground">
                  On track for launch
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Risk Score</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Low</div>
                <p className="text-xs text-muted-foreground">
                  3 identified risks
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Milestones */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Milestones</CardTitle>
              <CardDescription>Key dates and deliverables for the next 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: '2024-02-20', title: 'Finalize Launch Assets', owner: 'Design Team', priority: 'high' },
                  { date: '2024-02-25', title: 'Press Outreach Begins', owner: 'PR Team', priority: 'high' },
                  { date: '2024-02-28', title: 'Support Team Scaling', owner: 'Support Lead', priority: 'medium' },
                  { date: '2024-03-01', title: 'Product Hunt Launch', owner: 'Launch Team', priority: 'critical' },
                  { date: '2024-03-02', title: 'Hacker News Post', owner: 'Marketing', priority: 'high' },
                ].map((milestone, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <div>
                        <div className="font-medium">{milestone.title}</div>
                        <div className="text-sm text-muted-foreground">{milestone.owner} • {milestone.date}</div>
                      </div>
                    </div>
                    <Badge variant={milestone.priority === 'critical' ? 'destructive' : milestone.priority === 'high' ? 'default' : 'secondary'}>
                      {milestone.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="phases" className="space-y-6">
          {/* Phase Selector */}
          <div className="flex flex-wrap gap-2">
            {rolloutPhases.map((phase) => (
              <Button
                key={phase.id}
                variant={selectedPhase === phase.id ? 'default' : 'outline'}
                onClick={() => setSelectedPhase(phase.id)}
                className="flex items-center space-x-2"
              >
                {getStatusIcon(phase.status)}
                <span>{phase.name}</span>
                <Badge variant="secondary">{phase.duration}</Badge>
              </Button>
            ))}
          </div>

          {/* Phase Details */}
          {selectedPhaseData && (
            <div className="space-y-6">
              {/* Phase Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">{selectedPhaseData.name}</CardTitle>
                      <CardDescription>
                        {selectedPhaseData.duration} • Starting {selectedPhaseData.startDate}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={selectedPhaseData.status === 'completed' ? 'default' : 'secondary'}>
                        {selectedPhaseData.status}
                      </Badge>
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(selectedPhaseData.status)}`}></div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedPhaseData.targetUsers.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Target Users</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{selectedPhaseData.tasks.length}</div>
                      <div className="text-sm text-muted-foreground">Total Tasks</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{calculatePhaseProgress(selectedPhaseData).toFixed(0)}%</div>
                      <div className="text-sm text-muted-foreground">Complete</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Phase Progress</CardTitle>
                  <CardDescription>Task completion status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Progress value={calculatePhaseProgress(selectedPhaseData)} className="w-full" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {selectedPhaseData.tasks.map((task) => (
                        <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${
                              task.status === 'completed' ? 'bg-green-500' :
                              task.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-500'
                            }`}></div>
                            <div>
                              <div className="font-medium text-sm">{task.title}</div>
                              <div className="text-xs text-muted-foreground">{task.owner} • {task.dueDate}</div>
                            </div>
                          </div>
                          <Badge variant={
                            task.status === 'completed' ? 'default' :
                            task.status === 'in-progress' ? 'secondary' : 'outline'
                          }>
                            {task.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Objectives & Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Objectives</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {selectedPhaseData.keyObjectives.map((objective, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Target className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{objective}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Success Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedPhaseData.successMetrics.map((metric, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-sm">{metric.metric}</div>
                            <div className="text-xs text-muted-foreground">Target: {metric.target}</div>
                          </div>
                          {metric.current && (
                            <Badge variant="outline">{metric.current}</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Risks & Dependencies */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Risks & Mitigations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {selectedPhaseData.risks.map((risk, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{risk}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Dependencies</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {selectedPhaseData.dependencies.map((dependency, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm">{dependency}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="channels" className="space-y-6">
          {/* Launch Channels Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {launchChannels.map((channel) => (
              <Card key={channel.name}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{channel.name}</CardTitle>
                    <Badge variant={channel.status === 'launched' ? 'default' : channel.status === 'ready' ? 'secondary' : 'outline'}>
                      {channel.status}
                    </Badge>
                  </div>
                  <CardDescription>{channel.platform}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-medium">Launch Date</div>
                      <div className="text-sm text-muted-foreground">{channel.launchDate}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Expected Reach</div>
                      <div className="text-sm text-muted-foreground">{channel.expectedReach}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Target Audience</div>
                      <div className="text-sm text-muted-foreground">{channel.targetAudience}</div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span>Preparation</span>
                        <span>{channel.preparation}%</span>
                      </div>
                      <Progress value={channel.preparation} className="w-full" />
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-2">Required Assets</div>
                      <div className="flex flex-wrap gap-1">
                        {channel.assets.map((asset, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {asset}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Channel Readiness Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Channel Readiness Summary</CardTitle>
              <CardDescription>Overall preparation status across all launch channels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">4</div>
                    <div className="text-sm text-muted-foreground">Ready Channels</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">2</div>
                    <div className="text-sm text-muted-foreground">In Progress</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">81%</div>
                    <div className="text-sm text-muted-foreground">Average Readiness</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Overall Launch Readiness</span>
                    <span className="text-sm text-muted-foreground">81%</span>
                  </div>
                  <Progress value={81} className="w-full" />
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Next Actions</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Complete Reddit post preparation (r/SEO and r/SaaS)</li>
                    <li>• Finalize Product Hunt launch assets</li>
                    <li>• Prepare Hacker News technical demonstration</li>
                    <li>• Schedule social media posts for launch week</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-6">
          {/* Timeline View */}
          <Card>
            <CardHeader>
              <CardTitle>Launch Timeline</CardTitle>
              <CardDescription>Visual timeline of all rollout phases and key milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {rolloutPhases.map((phase, index) => (
                  <div key={phase.id} className="relative">
                    {index < rolloutPhases.length - 1 && (
                      <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
                    )}
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                        getStatusColor(phase.status)
                      }`}>
                        {getStatusIcon(phase.status)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold">{phase.name}</h3>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{phase.duration}</Badge>
                            <span className="text-sm text-muted-foreground">{phase.startDate}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Target: {phase.targetUsers.toLocaleString()} users
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Key Objectives</h4>
                            <ul className="space-y-1">
                              {phase.keyObjectives.slice(0, 2).map((objective, i) => (
                                <li key={i} className="text-sm text-muted-foreground">• {objective}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-medium text-sm mb-2">Success Metrics</h4>
                            <ul className="space-y-1">
                              {phase.successMetrics.slice(0, 2).map((metric, i) => (
                                <li key={i} className="text-sm text-muted-foreground">
                                  • {metric.metric}: {metric.target}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Critical Path */}
          <Card>
            <CardHeader>
              <CardTitle>Critical Path to Launch</CardTitle>
              <CardDescription>Must-complete items for successful public launch</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { 
                    title: 'Beta Phase Completion', 
                    date: '2024-02-29', 
                    owner: 'Product Team',
                    status: 'on-track',
                    impact: 'Blocks public launch'
                  },
                  { 
                    title: 'Infrastructure Scaling', 
                    date: '2024-02-28', 
                    owner: 'DevOps',
                    status: 'on-track',
                    impact: 'Launch day stability'
                  },
                  { 
                    title: 'Launch Asset Finalization', 
                    date: '2024-02-25', 
                    owner: 'Design Team',
                    status: 'at-risk',
                    impact: 'Marketing effectiveness'
                  },
                  { 
                    title: 'Support Team Scaling', 
                    date: '2024-02-28', 
                    owner: 'Support Lead',
                    status: 'on-track',
                    impact: 'User experience'
                  },
                  { 
                    title: 'Payment Processing Testing', 
                    date: '2024-02-26', 
                    owner: 'Engineering',
                    status: 'on-track',
                    impact: 'Revenue generation'
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        item.status === 'on-track' ? 'bg-green-500' : 
                        item.status === 'at-risk' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></div>
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm text-muted-foreground">{item.owner} • {item.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={
                        item.status === 'on-track' ? 'default' : 
                        item.status === 'at-risk' ? 'secondary' : 'destructive'
                      }>
                        {item.status}
                      </Badge>
                      <div className="text-xs text-muted-foreground mt-1">{item.impact}</div>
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