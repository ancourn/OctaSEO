'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WaitlistForm } from '@/components/waitlist/WaitlistForm';
import { OnboardingFlow } from '@/components/onboarding/OnboardingFlow';
import { AnalyticsDashboard } from '@/components/analytics/AnalyticsDashboard';
import { 
  Rocket, 
  Users, 
  TrendingUp, 
  Star, 
  CheckCircle, 
  Gift, 
  Share2, 
  Mail,
  Calendar,
  Target,
  Zap,
  Crown,
  ArrowRight,
  Sparkles,
  BarChart3,
  Brain,
  Shield,
  Globe
} from 'lucide-react';

export default function LaunchPage() {
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check for referral code in URL
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref');
    if (ref) {
      setReferralCode(ref);
    }

    // Check if user is logged in
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    // Redirect to dashboard or show success message
    alert('Welcome to SEO AI Pro! You\'re all set up.');
  };

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Get instant SEO insights with advanced AI algorithms',
    },
    {
      icon: Target,
      title: 'Competitive Intelligence',
      description: 'Outrank competitors with data-driven strategies',
    },
    {
      icon: Zap,
      title: 'Real-time Guidance',
      description: 'Receive actionable recommendations as you work',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Track your SEO performance with detailed metrics',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Optimize for search engines worldwide',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Your data is protected with bank-level security',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Marketing Director',
      company: 'TechCorp',
      content: 'SEO AI Pro transformed our content strategy. We saw a 40% increase in organic traffic within 3 months.',
    },
    {
      name: 'Mike Rodriguez',
      role: 'SEO Specialist',
      company: 'Digital Agency',
      content: 'The AI-powered insights are incredibly accurate. It\'s like having an SEO expert on your team 24/7.',
    },
    {
      name: 'Emily Watson',
      role: 'Content Creator',
      company: 'SoloPreneur',
      content: 'As a solo creator, SEO AI Pro gives me the competitive edge I need to rank higher and grow my audience.',
    },
  ];

  const stats = [
    { label: 'Beta Users', value: '2,847', icon: Users },
    { label: 'SEO Analyses', value: '45,231', icon: BarChart3 },
    { label: 'Success Rate', value: '94%', icon: TrendingUp },
    { label: 'Countries', value: '127', icon: Globe },
  ];

  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <OnboardingFlow 
          onComplete={handleOnboardingComplete} 
          userId={user?.id || 'demo-user'} 
        />
      </div>
    );
  }

  if (showAnalytics) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">Launch Analytics</h1>
              <p className="text-muted-foreground">Track your launch performance</p>
            </div>
            <Button onClick={() => setShowAnalytics(false)}>
              Back to Launch Page
            </Button>
          </div>
          <AnalyticsDashboard userId={user?.id} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="relative w-8 h-8">
                <div className="w-full h-full bg-primary rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
              <h1 className="text-2xl font-bold">SEO AI Pro</h1>
              <Badge variant="secondary" className="ml-2">
                <Rocket className="w-3 h-3 mr-1" />
                Launch
              </Badge>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Button variant="ghost">Features</Button>
              <Button variant="ghost">Pricing</Button>
              <Button variant="ghost">About</Button>
              <Button variant="ghost" onClick={() => setShowAnalytics(true)}>
                Analytics
              </Button>
            </nav>
            <div className="flex items-center space-x-2">
              {user ? (
                <Button onClick={() => setShowOnboarding(true)}>
                  Dashboard
                </Button>
              ) : (
                <>
                  <Button variant="outline">Sign In</Button>
                  <Button onClick={() => setShowOnboarding(true)}>
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <Star className="w-4 h-4 mr-1" />
              Launching Soon
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Revolutionize Your SEO with
              <span className="text-primary"> AI Power</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of marketers and content creators who are already using SEO AI Pro to 
              dominate search rankings and grow their organic traffic.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 mb-12">
              <WaitlistForm referralCode={referralCode || undefined} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center justify-center">
                    <stat.icon className="w-4 h-4 mr-1" />
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Everything You Need to Dominate SEO
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to help you rank higher, drive more traffic, and grow your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Loved by SEO Professionals
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See what our beta users are saying about SEO AI Pro.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-medium">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Launch Timeline Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Launch Roadmap
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're rolling out features in phases. Here's what to expect.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  phase: 'Phase 1 - Beta Launch',
                  date: 'Current',
                  status: 'active',
                  features: ['Waitlist access', 'Basic SEO analysis', 'Keyword research', 'Technical audit'],
                },
                {
                  phase: 'Phase 2 - Public Beta',
                  date: '2 weeks',
                  status: 'upcoming',
                  features: ['Competitor analysis', 'AI content optimization', 'Team collaboration', 'API access'],
                },
                {
                  phase: 'Phase 3 - Full Launch',
                  date: '1 month',
                  status: 'upcoming',
                  features: ['Advanced analytics', 'Custom reports', 'Enterprise features', 'Mobile app'],
                },
              ].map((phase, index) => (
                <Card key={index} className={`p-6 ${phase.status === 'active' ? 'border-primary' : ''}`}>
                  <div className="flex items-start space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      phase.status === 'active' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    }`}>
                      {phase.status === 'active' ? <CheckCircle className="w-5 h-5" /> : index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold">{phase.phase}</h3>
                        <Badge variant={phase.status === 'active' ? 'default' : 'secondary'}>
                          {phase.date}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {phase.features.map((feature, i) => (
                          <div key={i} className="text-sm text-muted-foreground flex items-center">
                            <ArrowRight className="w-3 h-3 mr-1" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-3xl">Ready to Transform Your SEO?</CardTitle>
              <CardDescription className="text-lg">
                Join the waitlist today and get exclusive access to our beta launch.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center space-y-4">
                <WaitlistForm referralCode={referralCode || undefined} />
                <p className="text-sm text-muted-foreground">
                  <Gift className="w-4 h-4 inline mr-1" />
                  Refer friends and get priority access!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold">SEO AI Pro</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered SEO optimization for the modern marketer.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Product</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>Features</div>
                <div>Pricing</div>
                <div>API</div>
                <div>Documentation</div>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-4">Company</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>About</div>
                <div>Blog</div>
                <div>Careers</div>
                <div>Contact</div>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-4">Connect</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>Twitter</div>
                <div>LinkedIn</div>
                <div>GitHub</div>
                <div>Discord</div>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 SEO AI Pro. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}