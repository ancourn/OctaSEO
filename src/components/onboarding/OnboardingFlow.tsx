'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Circle, ArrowRight, ArrowLeft, Sparkles, Target, Zap, Users } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: () => void;
  userId: string;
}

export function OnboardingFlow({ onComplete, userId }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [userData, setUserData] = useState({
    website: '',
    industry: '',
    goals: [] as string[],
    experience: '',
  });

  const steps = [
    {
      title: 'Welcome to SEO AI Pro',
      description: 'Let\'s get you set up for success',
      icon: Sparkles,
    },
    {
      title: 'Your Website',
      description: 'Tell us about your website',
      icon: Target,
    },
    {
      title: 'Industry & Goals',
      description: 'Help us understand your needs',
      icon: Zap,
    },
    {
      title: 'Experience Level',
      description: 'Tell us about your SEO experience',
      icon: Users,
    },
  ];

  const markStepComplete = (stepIndex: number) => {
    if (!completedSteps.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex]);
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      markStepComplete(currentStep);
      setCurrentStep(currentStep + 1);
    } else {
      markStepComplete(currentStep);
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = ((completedSteps.length + 1) / steps.length) * 100;

  const StepContent = () => {
    const currentStepData = steps[currentStep];
    const Icon = currentStepData.icon;

    switch (currentStep) {
      case 0:
        return (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Icon className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">{currentStepData.title}</h3>
              <p className="text-muted-foreground">{currentStepData.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <Card className="p-4">
                <CheckCircle className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-medium mb-1">AI-Powered Analysis</h4>
                <p className="text-sm text-muted-foreground">
                  Get instant SEO insights with advanced AI
                </p>
              </Card>
              <Card className="p-4">
                <CheckCircle className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-medium mb-1">Competitive Intelligence</h4>
                <p className="text-sm text-muted-foreground">
                  Outrank your competitors with data-driven strategies
                </p>
              </Card>
              <Card className="p-4">
                <CheckCircle className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-medium mb-1">Real-time Guidance</h4>
                <p className="text-sm text-muted-foreground">
                  Get actionable recommendations as you work
                </p>
              </Card>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{currentStepData.title}</h3>
              <p className="text-muted-foreground">{currentStepData.description}</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Website URL
                </label>
                <input
                  type="url"
                  placeholder="https://yourwebsite.com"
                  className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  value={userData.website}
                  onChange={(e) => setUserData({ ...userData, website: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  What type of website is it?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Blog', 'E-commerce', 'Business', 'Portfolio', 'News', 'Other'].map((type) => (
                    <button
                      key={type}
                      className={`p-3 text-left border rounded-md hover:bg-muted transition-colors ${
                        userData.industry === type ? 'border-primary bg-primary/5' : 'border-border'
                      }`}
                      onClick={() => setUserData({ ...userData, industry: type })}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{currentStepData.title}</h3>
              <p className="text-muted-foreground">{currentStepData.description}</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-3 block">
                  What are your main SEO goals? (Select all that apply)
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    'Increase organic traffic',
                    'Improve search rankings',
                    'Generate more leads',
                    'Boost online sales',
                    'Build brand authority',
                    'Local SEO optimization',
                    'Content marketing strategy',
                    'Technical SEO improvements'
                  ].map((goal) => (
                    <label key={goal} className="flex items-center space-x-2 p-3 border rounded-md hover:bg-muted cursor-pointer">
                      <input
                        type="checkbox"
                        checked={userData.goals.includes(goal)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setUserData({ ...userData, goals: [...userData.goals, goal] });
                          } else {
                            setUserData({ ...userData, goals: userData.goals.filter(g => g !== goal) });
                          }
                        }}
                        className="rounded"
                      />
                      <span className="text-sm">{goal}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{currentStepData.title}</h3>
              <p className="text-muted-foreground">{currentStepData.description}</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-3 block">
                  How would you describe your SEO experience?
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'beginner', label: 'Beginner - Just getting started with SEO' },
                    { value: 'intermediate', label: 'Intermediate - Some SEO knowledge and experience' },
                    { value: 'advanced', label: 'Advanced - Extensive SEO experience' },
                    { value: 'expert', label: 'Expert - SEO professional or agency' }
                  ].map((level) => (
                    <label key={level.value} className="flex items-center space-x-3 p-4 border rounded-md hover:bg-muted cursor-pointer">
                      <input
                        type="radio"
                        name="experience"
                        checked={userData.experience === level.value}
                        onChange={() => setUserData({ ...userData, experience: level.value })}
                        className="rounded"
                      />
                      <span className="text-sm">{level.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Progress Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Get Started</h2>
          <Badge variant="outline">
            Step {currentStep + 1} of {steps.length}
          </Badge>
        </div>
        <Progress value={progress} className="w-full" />
      </div>

      {/* Step Indicators */}
      <div className="flex justify-center space-x-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = completedSteps.includes(index);
          const isCurrent = index === currentStep;

          return (
            <div key={index} className="flex flex-col items-center space-y-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  isCompleted
                    ? 'bg-green-500 text-white'
                    : isCurrent
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>
              <span className="text-xs text-center text-muted-foreground">
                {step.title.split(' ')[0]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Current Step Content */}
      <Card>
        <CardContent className="p-6">
          <StepContent />
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 0}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
        <Button onClick={nextStep}>
          {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}