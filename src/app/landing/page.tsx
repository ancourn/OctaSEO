'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Brain, 
  Target, 
  TrendingUp, 
  Zap, 
  CheckCircle, 
  Star, 
  Users, 
  Shield,
  BarChart3,
  FileText,
  Globe,
  ArrowRight,
  Play,
  Award,
  Lightbulb,
  Rocket,
  Crown
} from 'lucide-react';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setEmail('');
      alert('Thank you for your interest! We\'ll notify you when we launch.');
    }, 1000);
  };

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced artificial intelligence analyzes your content and provides actionable SEO recommendations',
      benefits: ['Comprehensive content scoring', 'Intelligent keyword suggestions', 'Automated optimization tips']
    },
    {
      icon: Target,
      title: 'Keyword Intelligence',
      description: 'Discover high-value keywords with advanced clustering and intent analysis',
      benefits: ['Semantic keyword grouping', 'Search intent classification', 'Competitor keyword insights']
    },
    {
      icon: BarChart3,
      title: 'Competitive Intelligence',
      description: 'Outrank competitors with deep SERP analysis and gap identification',
      benefits: ['Real-time competitor tracking', 'Content gap analysis', 'Market positioning insights']
    },
    {
      icon: FileText,
      title: 'Content Optimization',
      description: 'Optimize your content for both search engines and users with AI guidance',
      benefits: ['Readability analysis', 'Content structure optimization', 'Semantic enrichment']
    },
    {
      icon: Globe,
      title: 'Technical SEO Audit',
      description: 'Comprehensive technical SEO audits with prioritized action items',
      benefits: ['Site health monitoring', 'Performance optimization', 'Mobile-friendliness checks']
    },
    {
      icon: Zap,
      title: 'AI Assistant',
      description: 'Your personal SEO coach with personalized planning and recommendations',
      benefits: ['Custom SEO strategies', 'Goal tracking', 'Progress monitoring']
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'SEO Manager',
      company: 'TechCorp',
      content: 'SEO AI Pro has transformed our SEO workflow. The AI-powered insights helped us increase organic traffic by 150% in just 3 months.',
      rating: 5
    },
    {
      name: 'Mike Rodriguez',
      role: 'Content Strategist',
      company: 'ContentStudio',
      content: 'The keyword clustering and competitive intelligence features are game-changers. We\'ve identified opportunities we never would have found manually.',
      rating: 5
    },
    {
      name: 'Emily Watson',
      role: 'Digital Marketing Director',
      company: 'GrowthCo',
      content: 'As a small team, SEO AI Pro gives us enterprise-level SEO capabilities. The ROI has been incredible.',
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started with basic SEO analysis',
      features: [
        'Basic content analysis',
        'Simple keyword suggestions',
        'Limited technical SEO checks',
        '1 competitor analysis',
        '5 analyses per month',
        'Community support'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Pro',
      price: '$29',
      description: 'Advanced SEO tools for growing businesses',
      features: [
        'Unlimited content analysis',
        'Advanced keyword research',
        'Comprehensive technical SEO',
        'Unlimited competitor analysis',
        'Keyword clustering',
        'Gap analysis',
        'Semantic enrichment',
        'Competitive intelligence',
        'AI assistant',
        'Priority support'
      ],
      cta: 'Start Free Trial',
      popular: true
    }
  ];

  const stats = [
    { label: 'SEO Score Improvement', value: '67%', description: 'Average increase in SEO scores' },
    { label: 'Time Saved', value: '15h', description: 'Weekly time saved on SEO tasks' },
    { label: 'Customer Satisfaction', value: '98%', description: 'Happy customers and growing' },
    { label: 'Features', value: '20+', description: 'Powerful SEO tools and features' }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold">SEO AI Pro</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
              <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
              <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => window.location.href = '/'}>Sign In</Button>
              <Button onClick={() => window.location.href = '/pricing'}>View Pricing</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="relative container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="inline-flex items-center space-x-1">
                  <Rocket className="w-3 h-3" />
                  <span>AI-Powered SEO Platform</span>
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Transform Your SEO with 
                  <span className="text-primary"> Artificial Intelligence</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Get comprehensive SEO analysis, keyword research, and competitive intelligence powered by advanced AI. 
                  Outrank your competitors and drive more organic traffic.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline">
                  <Play className="w-4 h-4 mr-2" />
                  Watch Demo
                </Button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>14-day free trial</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-3xl opacity-20"></div>
              <Card className="relative border-0 shadow-2xl">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">SEO Analysis Demo</CardTitle>
                  <CardDescription>See how AI analyzes your content</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Content Quality</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="w-full h-full bg-green-500"></div>
                        </div>
                        <span className="text-sm font-medium">92%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Keyword Optimization</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="w-4/5 h-full bg-blue-500"></div>
                        </div>
                        <span className="text-sm font-medium">85%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Technical SEO</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="w-3/5 h-full bg-yellow-500"></div>
                        </div>
                        <span className="text-sm font-medium">78%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">User Experience</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="w-11/12 h-full bg-green-500"></div>
                        </div>
                        <span className="text-sm font-medium">94%</span>
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">87%</div>
                      <div className="text-sm text-muted-foreground">Overall SEO Score</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="font-medium mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Powerful Features</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Everything You Need to Dominate SEO
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our AI-powered platform provides comprehensive SEO tools and insights to help you outrank competitors and drive organic traffic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <feature.icon className="w-12 h-12 text-primary mb-4" />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Simple Process</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              How SEO AI Pro Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get actionable SEO insights in minutes, not hours. Our AI does the heavy lifting so you can focus on strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Input Your Content',
                description: 'Simply paste your content or enter your website URL. Our AI will analyze it instantly.',
                icon: FileText
              },
              {
                step: '2',
                title: 'AI Analysis',
                description: 'Our advanced AI analyzes every aspect of your SEO, from content quality to technical factors.',
                icon: Brain
              },
              {
                step: '3',
                title: 'Get Actionable Insights',
                description: 'Receive prioritized recommendations and clear next steps to improve your rankings.',
                icon: Target
              }
            ].map((step, index) => (
              <Card key={index} className="text-center border-0 shadow-lg">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                  <CardDescription>{step.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Social Proof</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Loved by SEO Professionals
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join thousands of marketers and SEO professionals who trust SEO AI Pro to drive results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-medium">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role} at {testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Simple Pricing</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Start free and upgrade as you grow. All plans include our core AI-powered SEO features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`relative overflow-hidden ${plan.popular ? 'border-primary shadow-2xl scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.price !== '$0' && <span className="text-muted-foreground">/month</span>}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    size="lg"
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => window.location.href = '/pricing'}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Transform Your SEO Strategy?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of marketers and SEO professionals who are already using SEO AI Pro to drive results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => window.location.href = '/pricing'}>
              Start Free Trial
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Questions?</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to know about SEO AI Pro.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'How does the AI analysis work?',
                answer: 'Our AI uses advanced natural language processing and machine learning algorithms to analyze your content, compare it with top-ranking pages, and provide data-driven recommendations for improvement.'
              },
              {
                question: 'Is there a free trial available?',
                answer: 'Yes! We offer a 14-day free trial with full access to all Pro features. No credit card required to start.'
              },
              {
                question: 'Can I cancel my subscription anytime?',
                answer: 'Absolutely! You can cancel your subscription at any time. You\'ll continue to have access until the end of your billing period.'
              },
              {
                question: 'How accurate are the SEO recommendations?',
                answer: 'Our AI analyzes thousands of top-ranking pages and current SEO best practices to provide highly accurate recommendations. We continuously update our algorithms to ensure the best results.'
              },
              {
                question: 'Do you offer customer support?',
                answer: 'Yes! We offer 24/7 customer support for all Pro plan users. Free plan users have access to our community forum and documentation.'
              }
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Stay Updated with SEO Tips</h3>
              <p className="text-muted-foreground mb-6">
                Get the latest SEO insights, tips, and product updates delivered to your inbox.
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1"
                />
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                </Button>
              </form>
              <p className="text-xs text-muted-foreground mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Brain className="w-6 h-6 text-primary" />
                <span className="text-lg font-bold">SEO AI Pro</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered SEO analysis and optimization tools for modern businesses.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Product</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <a href="#features" className="block hover:text-foreground transition-colors">Features</a>
                <a href="#pricing" className="block hover:text-foreground transition-colors">Pricing</a>
                <a href="#" className="block hover:text-foreground transition-colors">API</a>
                <a href="#" className="block hover:text-foreground transition-colors">Documentation</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Company</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <a href="#" className="block hover:text-foreground transition-colors">About</a>
                <a href="#" className="block hover:text-foreground transition-colors">Blog</a>
                <a href="#" className="block hover:text-foreground transition-colors">Careers</a>
                <a href="#" className="block hover:text-foreground transition-colors">Contact</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Legal</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <a href="#" className="block hover:text-foreground transition-colors">Privacy Policy</a>
                <a href="#" className="block hover:text-foreground transition-colors">Terms of Service</a>
                <a href="#" className="block hover:text-foreground transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 SEO AI Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}