'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Users, Gift, Share2, CheckCircle, Clock } from 'lucide-react';

interface WaitlistFormProps {
  referralCode?: string;
}

export function WaitlistForm({ referralCode }: WaitlistFormProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [position, setPosition] = useState<number | null>(null);
  const [inviteCode, setInviteCode] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          name,
          referralCode,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        setPosition(data.position);
        setInviteCode(data.inviteCode);
      } else {
        alert(data.error || 'Failed to join waitlist');
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  if (submitted) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <CardTitle>You're on the list!</CardTitle>
          <CardDescription>
            Welcome to the SEO AI Pro waitlist
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">
              #{position}
            </p>
            <p className="text-sm text-muted-foreground">
              Your position in line
            </p>
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium">Your Invite Code:</p>
            <div className="flex items-center space-x-2">
              <Input value={inviteCode} readOnly className="font-mono" />
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(inviteCode)}
              >
                Copy
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">Share your referral link:</p>
            <div className="flex items-center space-x-2">
              <Input 
                value={`${window.location.origin}?ref=${inviteCode}`} 
                readOnly 
                className="font-mono text-xs" 
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(`${window.location.origin}?ref=${inviteCode}`)}
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="bg-muted p-3 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <Gift className="w-4 h-4 inline mr-1" />
              Refer friends to move up the waitlist faster!
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Mail className="w-5 h-5" />
          <span>Join the Waitlist</span>
        </CardTitle>
        <CardDescription>
          Be the first to experience AI-powered SEO optimization
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email Address
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Name (Optional)
            </label>
            <Input
              id="name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {referralCode && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm text-green-800">
                <Gift className="w-4 h-4 inline mr-1" />
                You were referred by a friend! You'll get priority access.
              </p>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Joining...' : 'Join Waitlist'}
          </Button>
        </form>

        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>Waitlist Size</span>
            </span>
            <Badge variant="secondary">1,234</Badge>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>Next Batch</span>
            </span>
            <Badge variant="outline">2 days</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}