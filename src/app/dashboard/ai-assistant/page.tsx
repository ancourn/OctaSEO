'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  MessageSquare, 
  Target, 
  TrendingUp, 
  Brain, 
  CheckCircle, 
  Clock, 
  Calendar,
  Plus,
  Send,
  Bot,
  User,
  AlertCircle,
  Zap,
  Award,
  BarChart3,
  FileText,
  Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  context?: any;
}

interface SEOGoal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  status: 'active' | 'completed' | 'paused';
  progress: number;
  metrics: Array<{
    name: string;
    target: number;
    current: number;
    unit: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

interface SEOPlan {
  id: string;
  title: string;
  description: string;
  timeline: string;
  phases: Array<{
    name: string;
    duration: string;
    tasks: string[];
    priority: 'high' | 'medium' | 'low';
  }>;
  recommendations: string[];
  createdAt: string;
  lastUpdated: string;
}

interface Recommendation {
  immediateActions: Array<{
    title: string;
    description: string;
    impact: string;
    timeframe: string;
  }>;
  strategicMoves: Array<{
    title: string;
    description: string;
    priority: string;
    timeline: string;
  }>;
  longTermGoals: Array<{
    title: string;
    description: string;
    importance: string;
    timeline: string;
  }>;
  insights: string[];
}

export default function AIAssistantDashboard() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [goals, setGoals] = useState<SEOGoal[]>([]);
  const [plans, setPlans] = useState<SEOPlan[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation | null>(null);
  const [showGoalDialog, setShowGoalDialog] = useState(false);
  const [showPlanDialog, setShowPlanDialog] = useState(false);
  const [showAuditDialog, setShowAuditDialog] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', description: '', targetDate: '' });
  const [planDescription, setPlanDescription] = useState('');
  const [auditData, setAuditData] = useState({ url: '', content: '', focus: '' });
  const [auditResult, setAuditResult] = useState<any>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Get session from localStorage
    const savedSession = localStorage.getItem('seo_ai_pro_session');
    if (savedSession) {
      setSessionId(savedSession);
      loadAssistantData(savedSession);
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadAssistantData = async (sessionId: string) => {
    try {
      // Load goals
      const goalsResponse = await fetch(`/api/ai-assistant?sessionId=${sessionId}&type=goals`);
      const goalsData = await goalsResponse.json();
      setGoals(goalsData.goals || []);

      // Load plans
      const plansResponse = await fetch(`/api/ai-assistant?sessionId=${sessionId}&type=plans`);
      const plansData = await plansResponse.json();
      setPlans(plansData.plans || []);

      // Load chat history
      const chatResponse = await fetch(`/api/ai-assistant?sessionId=${sessionId}&type=chat`);
      const chatData = await chatResponse.json();
      setMessages(chatData.history || []);

      // Load recommendations
      const recResponse = await fetch(`/api/ai-assistant?sessionId=${sessionId}&type=recommendations`);
      const recData = await recResponse.json();
      setRecommendations(recData.recommendations);
    } catch (error) {
      console.error('Failed to load assistant data:', error);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !sessionId || isLoading) return;

    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          action: 'chat',
          message: inputMessage,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response');
      }

      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        role: 'assistant',
        content: data.response,
        timestamp: new Date().toISOString(),
        context: data,
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Show suggestions as toast
      if (data.suggestions && data.suggestions.length > 0) {
        toast({
          title: "AI Suggestions",
          description: data.suggestions.join(' • '),
        });
      }

    } catch (error) {
      console.error('Chat error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to get AI response",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const createGoal = async () => {
    if (!newGoal.title || !newGoal.targetDate || !sessionId) return;

    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          action: 'update_goal',
          goalData: newGoal,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setGoals(prev => [...prev, data.goal]);
        setShowGoalDialog(false);
        setNewGoal({ title: '', description: '', targetDate: '' });
        toast({
          title: "Goal Created",
          description: "SEO goal created successfully!",
        });
      }
    } catch (error) {
      console.error('Create goal error:', error);
      toast({
        title: "Error",
        description: "Failed to create goal",
        variant: "destructive",
      });
    }
  };

  const createPlan = async () => {
    if (!planDescription.trim() || !sessionId) return;

    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          action: 'create_plan',
          message: planDescription,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setPlans(prev => [...prev, data.plan]);
        setShowPlanDialog(false);
        setPlanDescription('');
        toast({
          title: "Plan Created",
          description: "SEO plan created successfully!",
        });
      }
    } catch (error) {
      console.error('Create plan error:', error);
      toast({
        title: "Error",
        description: "Failed to create plan",
        variant: "destructive",
      });
    }
  };

  const performAudit = async () => {
    if (!sessionId) return;

    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          action: 'analyze_audit',
          auditData: auditData,
        }),
      });

      const data = await response.json();
      setAuditResult(data);
      setShowAuditDialog(false);
      toast({
        title: "Audit Complete",
        description: "SEO audit analysis completed!",
      });
    } catch (error) {
      console.error('Audit error:', error);
      toast({
        title: "Error",
        description: "Failed to perform audit",
        variant: "destructive",
      });
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!sessionId) {
    return (
      <div className="container mx-auto p-6">
        <Card>
          <CardContent className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Authentication Required</h3>
            <p className="text-muted-foreground mb-4">
              Please sign in to access the AI Assistant features.
            </p>
            <Button onClick={() => window.location.href = '/'}>
              Go to Main App
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Brain className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">AI Assistant</h1>
          <p className="text-muted-foreground">
            Your personalized SEO coach and planning assistant
          </p>
        </div>
      </div>

      <Tabs defaultValue="chat" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="chat">Chat Assistant</TabsTrigger>
          <TabsTrigger value="goals">Goals & Tracking</TabsTrigger>
          <TabsTrigger value="plans">SEO Plans</TabsTrigger>
          <TabsTrigger value="tools">AI Tools</TabsTrigger>
        </TabsList>

        {/* Chat Assistant Tab */}
        <TabsContent value="chat" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Chat Interface */}
            <div className="lg:col-span-3">
              <Card className="h-[600px] flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    SEO Chat Assistant
                  </CardTitle>
                  <CardDescription>
                    Ask questions about SEO, get recommendations, and receive personalized advice
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 border rounded-lg bg-muted/50">
                    {messages.length === 0 && (
                      <div className="text-center text-muted-foreground py-8">
                        <Bot className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Start a conversation with your AI SEO assistant!</p>
                        <p className="text-sm mt-2">Ask about keyword research, technical SEO, content optimization, or competitor analysis.</p>
                      </div>
                    )}
                    
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-3 ${
                            message.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}
                        >
                          <div className="flex items-center space-x-2 mb-1">
                            {message.role === 'user' ? (
                              <User className="w-4 h-4" />
                            ) : (
                              <Bot className="w-4 h-4" />
                            )}
                            <span className="text-xs opacity-70">
                              {new Date(message.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                          
                          {message.context?.suggestions && (
                            <div className="mt-2 pt-2 border-t border-white/20">
                              <p className="text-xs font-medium mb-1">Suggestions:</p>
                              <div className="space-y-1">
                                {message.context.suggestions.map((suggestion: string, index: number) => (
                                  <div key={index} className="text-xs opacity-80">• {suggestion}</div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-muted rounded-lg p-3">
                          <div className="flex items-center space-x-2">
                            <Bot className="w-4 h-4" />
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                              <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div ref={messagesEndRef} />
                  </div>
                  
                  <div className="flex space-x-2">
                    <Input
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder="Ask about SEO strategies, keyword research, technical issues..."
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      disabled={isLoading}
                    />
                    <Button onClick={sendMessage} disabled={isLoading || !inputMessage.trim()}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setShowGoalDialog(true)}
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Create Goal
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setShowPlanDialog(true)}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Create SEO Plan
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setShowAuditDialog(true)}
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Quick Audit
                  </Button>
                </CardContent>
              </Card>

              {recommendations && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {recommendations.insights?.slice(0, 3).map((insight, index) => (
                        <div key={index} className="text-sm p-2 bg-muted rounded">
                          {insight}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Goals & Tracking Tab */}
        <TabsContent value="goals" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">SEO Goals</h2>
              <p className="text-muted-foreground">Track your SEO objectives and progress</p>
            </div>
            <Button onClick={() => setShowGoalDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              New Goal
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {goals.map((goal) => (
              <Card key={goal.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{goal.title}</CardTitle>
                    <Badge className={getStatusColor(goal.status)}>
                      {goal.status}
                    </Badge>
                  </div>
                  <CardDescription>{goal.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>{goal.progress}%</span>
                    </div>
                    <Progress value={goal.progress} />
                  </div>

                  <div className="text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Target: {new Date(goal.targetDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {goal.metrics.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Metrics:</h4>
                      {goal.metrics.map((metric, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span>{metric.name}</span>
                          <span>{metric.current} / {metric.target} {metric.unit}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}

            {goals.length === 0 && (
              <Card className="md:col-span-2 lg:col-span-3">
                <CardContent className="text-center py-12">
                  <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Goals Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Create your first SEO goal to start tracking your progress.
                  </p>
                  <Button onClick={() => setShowGoalDialog(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Goal
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* SEO Plans Tab */}
        <TabsContent value="plans" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">SEO Plans</h2>
              <p className="text-muted-foreground">Your strategic SEO roadmaps</p>
            </div>
            <Button onClick={() => setShowPlanDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Plan
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {plans.map((plan) => (
              <Card key={plan.id}>
                <CardHeader>
                  <CardTitle className="text-xl">{plan.title}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{plan.timeline}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Created: {new Date(plan.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Plan Phases:</h4>
                    <div className="space-y-3">
                      {plan.phases.map((phase, index) => (
                        <div key={index} className="border rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-medium">{phase.name}</h5>
                            <div className="flex items-center space-x-2">
                              <Badge className={getPriorityColor(phase.priority)}>
                                {phase.priority}
                              </Badge>
                              <span className="text-sm text-muted-foreground">{phase.duration}</span>
                            </div>
                          </div>
                          <div className="space-y-1">
                            {phase.tasks.slice(0, 3).map((task, taskIndex) => (
                              <div key={taskIndex} className="text-sm flex items-center space-x-2">
                                <CheckCircle className="w-3 h-3 text-green-500" />
                                <span>{task}</span>
                              </div>
                            ))}
                            {phase.tasks.length > 3 && (
                              <div className="text-sm text-muted-foreground">
                                +{phase.tasks.length - 3} more tasks
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {plan.recommendations.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2">Key Recommendations:</h4>
                      <div className="space-y-1">
                        {plan.recommendations.slice(0, 3).map((rec, index) => (
                          <div key={index} className="text-sm p-2 bg-muted rounded">
                            {rec}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}

            {plans.length === 0 && (
              <Card className="lg:col-span-2">
                <CardContent className="text-center py-12">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No SEO Plans Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Create your first SEO plan to get a strategic roadmap for your optimization efforts.
                  </p>
                  <Button onClick={() => setShowPlanDialog(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Plan
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* AI Tools Tab */}
        <TabsContent value="tools" className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">AI Tools</h2>
            <p className="text-muted-foreground">Advanced AI-powered SEO tools and analysis</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  SEO Audit
                </CardTitle>
                <CardDescription>
                  Comprehensive AI-powered SEO audit with actionable recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full"
                  onClick={() => setShowAuditDialog(true)}
                >
                  Start Audit
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Performance Analysis
                </CardTitle>
                <CardDescription>
                  Analyze your website's performance and identify optimization opportunities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">
                  Coming Soon
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Competitor Intelligence
                </CardTitle>
                <CardDescription>
                  Deep dive into competitor strategies and find opportunities to outrank them
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full"
                  onClick={() => window.location.href = '/dashboard/competitive-intelligence'}
                >
                  Open Tool
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Audit Results */}
          {auditResult && (
            <Card>
              <CardHeader>
                <CardTitle>Audit Results</CardTitle>
                <CardDescription>
                  AI-powered SEO audit analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Overall Score */}
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    {auditResult.overallScore}/100
                  </div>
                  <Progress value={auditResult.overallScore} className="w-64 mx-auto" />
                </div>

                {/* Category Scores */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {Object.entries(auditResult.categories).map(([category, data]: [string, any]) => (
                    <div key={category} className="border rounded-lg p-4">
                      <h4 className="font-semibold capitalize mb-2">{category}</h4>
                      <div className="text-2xl font-bold mb-2">{data.score}/100</div>
                      <Progress value={data.score} className="mb-2" />
                      <div className="text-sm text-muted-foreground">
                        {data.issues.length} issues found
                      </div>
                    </div>
                  ))}
                </div>

                {/* Priority Actions */}
                <div>
                  <h4 className="font-semibold mb-3">Priority Actions</h4>
                  <div className="space-y-2">
                    {auditResult.priorityActions.map((action: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h5 className="font-medium">{action.title}</h5>
                          <p className="text-sm text-muted-foreground">{action.description}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getPriorityColor(action.priority)}>
                            {action.priority}
                          </Badge>
                          <Badge variant="outline">{action.impact}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Steps */}
                <div>
                  <h4 className="font-semibold mb-3">Recommended Next Steps</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {auditResult.nextSteps.map((step: string, index: number) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-muted rounded">
                        <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                          {index + 1}
                        </span>
                        <span className="text-sm">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Create Goal Dialog */}
      <Dialog open={showGoalDialog} onOpenChange={setShowGoalDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create SEO Goal</DialogTitle>
            <DialogDescription>
              Set a new SEO goal to track your progress
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Goal Title</label>
              <Input
                value={newGoal.title}
                onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                placeholder="e.g., Increase organic traffic by 50%"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <Textarea
                value={newGoal.description}
                onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
                placeholder="Describe your goal and how you plan to achieve it..."
                rows={3}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Target Date</label>
              <Input
                type="date"
                value={newGoal.targetDate}
                onChange={(e) => setNewGoal({...newGoal, targetDate: e.target.value})}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowGoalDialog(false)}>
                Cancel
              </Button>
              <Button onClick={createGoal}>
                Create Goal
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Plan Dialog */}
      <Dialog open={showPlanDialog} onOpenChange={setShowPlanDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create SEO Plan</DialogTitle>
            <DialogDescription>
              Describe what kind of SEO plan you need, and AI will create it for you
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Plan Description</label>
              <Textarea
                value={planDescription}
                onChange={(e) => setPlanDescription(e.target.value)}
                placeholder="e.g., I need a 3-month SEO plan for my e-commerce website to increase organic traffic and improve rankings for product keywords..."
                rows={4}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowPlanDialog(false)}>
                Cancel
              </Button>
              <Button onClick={createPlan}>
                Create Plan
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Audit Dialog */}
      <Dialog open={showAuditDialog} onOpenChange={setShowAuditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>SEO Audit</DialogTitle>
            <DialogDescription>
              Perform an AI-powered SEO audit of your website
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Website URL (Optional)</label>
              <Input
                value={auditData.url}
                onChange={(e) => setAuditData({...auditData, url: e.target.value})}
                placeholder="https://yoursite.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Content Sample (Optional)</label>
              <Textarea
                value={auditData.content}
                onChange={(e) => setAuditData({...auditData, content: e.target.value})}
                placeholder="Paste a sample of your content for analysis..."
                rows={4}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Focus Area</label>
              <Input
                value={auditData.focus}
                onChange={(e) => setAuditData({...auditData, focus: e.target.value})}
                placeholder="e.g., technical SEO, content optimization, keywords..."
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAuditDialog(false)}>
                Cancel
              </Button>
              <Button onClick={performAudit}>
                Start Audit
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}