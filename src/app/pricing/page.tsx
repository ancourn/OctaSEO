'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CheckCircle, 
  Star, 
  Crown, 
  Zap, 
  TrendingUp, 
  Target, 
  Brain, 
  Users,
  Shield,
  CreditCard,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  limits: {
    analysesPerMonth: number;
    keywordsPerMonth: number;
    competitorsPerMonth: number;
    features: string[];
  };
}

interface Usage {
  analysesThisMonth: number;
  keywordsResearched: number;
  competitorsAnalyzed: number;
  lastReset: string;
}

export default function PricingPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [currentPlan, setCurrentPlan] = useState<Plan | null>(null);
  const [usage, setUsage] = useState<Usage | null>(null);
  const [loading, setLoading] = useState(false);
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    // Get session from localStorage
    const savedSession = localStorage.getItem('seo_ai_pro_session');
    if (savedSession) {
      setSessionId(savedSession);
    }
    
    loadPlans();
  }, []);

  useEffect(() => {
    if (sessionId) {
      loadUserPlans();
    }
  }, [sessionId]);

  const loadPlans = async () => {
    try {
      const response = await fetch('/api/plans');
      const data = await response.json();
      setPlans(data.plans || []);
    } catch (error) {
      console.error('Failed to load plans:', error);
    }
  };

  const loadUserPlans = async () => {
    try {
      const response = await fetch(`/api/plans?sessionId=${sessionId}`);
      const data = await response.json();
      if (data.currentPlan) {
        setCurrentPlan(data.currentPlan);
        setUsage(data.usage);
      }
    } catch (error) {
      console.error('Failed to load user plans:', error);
    }
  };

  const handleUpgrade = (plan: Plan) => {
    setSelectedPlan(plan);
    setShowUpgradeDialog(true);
  };

  const confirmUpgrade = async () => {
    if (!selectedPlan || !sessionId) return;

    setLoading(true);
    try {
      // In a real implementation, this would integrate with Stripe
      const response = await fetch('/api/plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'upgrade_plan',
          sessionId,
          newPlan: selectedPlan.id
        })
      });

      const data = await response.json();
      if (data.success) {
        setCurrentPlan(selectedPlan);
        setShowUpgradeDialog(false);
        // Show success message
        alert(`Successfully upgraded to ${selectedPlan.name}!`);
      } else {
        alert('Upgrade failed: ' + data.error);
      }
    } catch (error) {
      console.error('Upgrade failed:', error);
      alert('Upgrade failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getUsagePercentage = (used: number, limit: number) => {
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="relative w-8 h-8">
                <img src="/logo.svg" alt="SEO AI Pro" className="w-full h-full object-contain" />
              </div>
              <h1 className="text-2xl font-bold">SEO AI Pro</h1>
            </div>
            <nav className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => window.location.href = '/'}>
                Back to App
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Choose the perfect plan for your SEO needs. Start free and upgrade as you grow.
          </p>
          <div className="flex items-center justify-center space-x-2">
            <Shield className="w-5 h-5 text-green-500" />
            <span className="text-sm text-muted-foreground">30-day money-back guarantee</span>
          </div>
        </div>

        <Tabs defaultValue="pricing" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-12">
            <TabsTrigger value="pricing">Pricing Plans</TabsTrigger>
            <TabsTrigger value="usage">My Usage</TabsTrigger>
          </TabsList>

          <TabsContent value="pricing" className="space-y-8">
            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {plans.map((plan) => (
                <Card 
                  key={plan.id} 
                  className={`relative overflow-hidden transition-all hover:shadow-lg ${
                    plan.id === 'pro' ? 'border-primary shadow-lg scale-105' : ''
                  }`}
                >
                  {plan.id === 'pro' && (
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-sm font-medium">
                      Most Popular
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-8">
                    <div className="flex items-center justify-center mb-4">
                      {plan.id === 'free' ? (
                        <Star className="w-8 h-8 text-blue-500" />
                      ) : (
                        <Crown className="w-8 h-8 text-yellow-500" />
                      )}
                    </div>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <CardDescription className="text-base">{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">
                        {plan.price === 0 ? 'Free' : `$${plan.price}`}
                      </span>
                      {plan.price > 0 && (
                        <span className="text-muted-foreground">/month</span>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {/* Usage Limits */}
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Content Analyses</span>
                        <span className="font-medium">{plan.limits.analysesPerMonth}/month</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Keyword Research</span>
                        <span className="font-medium">{plan.limits.keywordsPerMonth}/month</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Competitor Analysis</span>
                        <span className="font-medium">{plan.limits.competitorsPerMonth}/month</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Features:</h4>
                      <div className="space-y-2">
                        {plan.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Button 
                      className="w-full" 
                      size="lg"
                      variant={plan.id === 'pro' ? 'default' : 'outline'}
                      onClick={() => handleUpgrade(plan)}
                      disabled={currentPlan?.id === plan.id || loading}
                    >
                      {currentPlan?.id === plan.id ? (
                        'Current Plan'
                      ) : plan.price === 0 ? (
                        'Get Started'
                      ) : (
                        <>
                          Upgrade to {plan.name}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Feature Comparison */}
            <Card className="max-w-6xl mx-auto">
              <CardHeader>
                <CardTitle>Feature Comparison</CardTitle>
                <CardDescription>
                  Detailed comparison of features between Free and Pro plans
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Feature</th>
                        <th className="text-center py-3 px-4">Free</th>
                        <th className="text-center py-3 px-4">Pro</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-3 px-4">Content Analysis</td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Keyword Research</td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Technical SEO Audit</td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Competitor Analysis</td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Keyword Clustering</td>
                        <td className="text-center py-3 px-4">
                          <span className="text-red-500">✗</span>
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Gap Analysis</td>
                        <td className="text-center py-3 px-4">
                          <span className="text-red-500">✗</span>
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Semantic Enrichment</td>
                        <td className="text-center py-3 px-4">
                          <span className="text-red-500">✗</span>
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Competitive Intelligence</td>
                        <td className="text-center py-3 px-4">
                          <span className="text-red-500">✗</span>
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">AI Assistant</td>
                        <td className="text-center py-3 px-4">
                          <span className="text-red-500">✗</span>
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Priority Support</td>
                        <td className="text-center py-3 px-4">
                          <span className="text-red-500">✗</span>
                        </td>
                        <td className="text-center py-3 px-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="usage" className="space-y-8">
            {currentPlan && usage ? (
              <div className="max-w-4xl mx-auto space-y-6">
                {/* Current Plan Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      {currentPlan.id === 'pro' ? (
                        <Crown className="w-5 h-5 mr-2 text-yellow-500" />
                      ) : (
                        <Star className="w-5 h-5 mr-2 text-blue-500" />
                      )}
                      Current Plan: {currentPlan.name}
                    </CardTitle>
                    <CardDescription>
                      Your usage and limits for the current billing period
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Usage Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Content Analyses</span>
                          <span className={`text-sm ${getUsageColor(getUsagePercentage(usage.analysesThisMonth, currentPlan.limits.analysesPerMonth))}`}>
                            {usage.analysesThisMonth} / {currentPlan.limits.analysesPerMonth}
                          </span>
                        </div>
                        <Progress 
                          value={getUsagePercentage(usage.analysesThisMonth, currentPlan.limits.analysesPerMonth)} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground">
                          {currentPlan.limits.analysesPerMonth - usage.analysesThisMonth} remaining
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Keyword Research</span>
                          <span className={`text-sm ${getUsageColor(getUsagePercentage(usage.keywordsResearched, currentPlan.limits.keywordsPerMonth))}`}>
                            {usage.keywordsResearched} / {currentPlan.limits.keywordsPerMonth}
                          </span>
                        </div>
                        <Progress 
                          value={getUsagePercentage(usage.keywordsResearched, currentPlan.limits.keywordsPerMonth)} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground">
                          {currentPlan.limits.keywordsPerMonth - usage.keywordsResearched} remaining
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Competitor Analysis</span>
                          <span className={`text-sm ${getUsageColor(getUsagePercentage(usage.competitorsAnalyzed, currentPlan.limits.competitorsPerMonth))}`}>
                            {usage.competitorsAnalyzed} / {currentPlan.limits.competitorsPerMonth}
                          </span>
                        </div>
                        <Progress 
                          value={getUsagePercentage(usage.competitorsAnalyzed, currentPlan.limits.competitorsPerMonth)} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground">
                          {currentPlan.limits.competitorsPerMonth - usage.competitorsAnalyzed} remaining
                        </p>
                      </div>
                    </div>

                    {/* Usage Warnings */}
                    {(getUsagePercentage(usage.analysesThisMonth, currentPlan.limits.analysesPerMonth) >= 80 ||
                     getUsagePercentage(usage.keywordsResearched, currentPlan.limits.keywordsPerMonth) >= 80 ||
                     getUsagePercentage(usage.competitorsAnalyzed, currentPlan.limits.competitorsPerMonth) >= 80) && (
                      <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          You're approaching your usage limits. Consider upgrading to Pro for unlimited access to all features.
                        </AlertDescription>
                      </Alert>
                    )}

                    {/* Upgrade CTA */}
                    {currentPlan.id === 'free' && (
                      <div className="text-center pt-4">
                        <Button 
                          size="lg" 
                          onClick={() => handleUpgrade(plans.find(p => p.id === 'pro')!)}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                          <Crown className="w-4 h-4 mr-2" />
                          Upgrade to Pro - Unlock Unlimited Features
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Available Features */}
                <Card>
                  <CardHeader>
                    <CardTitle>Your Available Features</CardTitle>
                    <CardDescription>
                      Features included in your {currentPlan.name} plan
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentPlan.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2 p-3 border rounded-lg">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="max-w-md mx-auto">
                <CardContent className="text-center py-12">
                  <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Sign in to view usage</h3>
                  <p className="text-muted-foreground mb-4">
                    Please sign in to view your current plan and usage statistics.
                  </p>
                  <Button onClick={() => window.location.href = '/'}>
                    Go to App
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Upgrade Confirmation Dialog */}
      <Dialog open={showUpgradeDialog} onOpenChange={setShowUpgradeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upgrade to {selectedPlan?.name}</DialogTitle>
            <DialogDescription>
              {selectedPlan?.price === 0 
                ? 'You are about to switch to the Free plan.'
                : `You are about to upgrade to the ${selectedPlan?.name} plan for $${selectedPlan?.price}/month.`
              }
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedPlan?.price > 0 && (
              <Alert>
                <CreditCard className="h-4 w-4" />
                <AlertDescription>
                  In a real implementation, this would integrate with Stripe for secure payment processing.
                </AlertDescription>
              </Alert>
            )}
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowUpgradeDialog(false)}>
                Cancel
              </Button>
              <Button onClick={confirmUpgrade} disabled={loading}>
                {loading ? 'Processing...' : 'Confirm Upgrade'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}