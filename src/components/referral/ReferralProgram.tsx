'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Share2, 
  Gift, 
  Users, 
  Copy, 
  Mail, 
  MessageCircle, 
  Twitter, 
  Linkedin,
  Trophy,
  Star,
  Calendar,
  TrendingUp,
  CheckCircle,
  Clock
} from 'lucide-react';

interface ReferralStats {
  totalReferrals: number;
  completedReferrals: number;
  pendingReferrals: number;
  totalRewards: number;
  referrals: Array<{
    id: string;
    code: string;
    status: string;
    reward: number;
    referred: {
      id: string;
      name: string;
      email: string;
      createdAt: string;
    };
    createdAt: string;
  }>;
}

interface ReferralProgramProps {
  userId: string;
}

export function ReferralProgram({ userId }: ReferralProgramProps) {
  const [referralCode, setReferralCode] = useState('');
  const [stats, setStats] = useState<ReferralStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchReferralData();
  }, [userId]);

  const fetchReferralData = async () => {
    try {
      // Get or create referral code
      const codeResponse = await fetch('/api/referrals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId }),
      });

      if (codeResponse.ok) {
        const codeData = await codeResponse.json();
        setReferralCode(codeData.code);
      }

      // Get referral stats
      const statsResponse = await fetch(`/api/referrals?userId=${userId}`);
      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData);
      }
    } catch (error) {
      console.error('Failed to fetch referral data:', error);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOnSocial = (platform: string) => {
    const text = `I'm using SEO AI Pro to revolutionize my SEO strategy! Join me with my referral code: ${referralCode}`;
    const url = `${window.location.origin}?ref=${referralCode}`;

    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    };

    if (urls[platform as keyof typeof urls]) {
      window.open(urls[platform as keyof typeof urls], '_blank');
    }
  };

  const sendEmailInvite = () => {
    const subject = 'Join me on SEO AI Pro!';
    const body = `Hi there!\n\nI'm using SEO AI Pro to revolutionize my SEO strategy, and I thought you might be interested too.\n\nJoin with my referral code: ${referralCode}\n\nSign up here: ${window.location.origin}?ref=${referralCode}\n\nBest regards`;
    
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const referralLink = `${window.location.origin}?ref=${referralCode}`;
  const conversionRate = stats ? (stats.completedReferrals / stats.totalReferrals * 100) : 0;
  const progressPercentage = stats ? Math.min((stats.completedReferrals / 10) * 100, 100) : 0;

  const rewards = [
    { referrals: 1, reward: '7 days free access', icon: Gift },
    { referrals: 3, reward: '1 month free', icon: Trophy },
    { referrals: 5, reward: '3 months free', icon: Star },
    { referrals: 10, reward: 'Lifetime membership', icon: Crown },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Referral Program</h2>
        <p className="text-muted-foreground">
          Invite friends and earn rewards while helping them discover SEO AI Pro
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Referrals</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalReferrals || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.completedReferrals || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.pendingReferrals || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rewards</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalRewards || 0} days</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="share" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="share">Share & Invite</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
          <TabsTrigger value="tracking">Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="share" className="space-y-6">
          {/* Referral Link */}
          <Card>
            <CardHeader>
              <CardTitle>Your Referral Link</CardTitle>
              <CardDescription>
                Share this link with friends to invite them to SEO AI Pro
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Input value={referralLink} readOnly className="font-mono" />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(referralLink)}
                >
                  {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Referral Code:</span>
                <Badge variant="secondary" className="font-mono">
                  {referralCode}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(referralCode)}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Share Options */}
          <Card>
            <CardHeader>
              <CardTitle>Share Options</CardTitle>
              <CardDescription>
                Choose how you want to share your referral link
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => shareOnSocial('twitter')}
                >
                  <Twitter className="w-6 h-6" />
                  <span>Share on Twitter</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => shareOnSocial('linkedin')}
                >
                  <Linkedin className="w-6 h-6" />
                  <span>Share on LinkedIn</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={sendEmailInvite}
                >
                  <Mail className="w-6 h-6" />
                  <span>Send Email</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => copyToClipboard(referralLink)}
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>Copy Link</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Email Templates */}
          <Card>
            <CardHeader>
              <CardTitle>Email Templates</CardTitle>
              <CardDescription>
                Use these templates to invite your friends
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium mb-2">Casual Template</h4>
                  <div className="bg-muted p-3 rounded-lg text-sm">
                    Hey! I found this amazing SEO tool called SEO AI Pro that's been helping me rank higher. 
                    Thought you might be interested too! Use my referral code: {referralCode}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Professional Template</h4>
                  <div className="bg-muted p-3 rounded-lg text-sm">
                    Hi [Name],<br/><br/>
                    I wanted to share SEO AI Pro, an AI-powered SEO optimization platform that's been 
                    delivering excellent results for my content strategy. They're currently in beta, 
                    and I have a few referral codes available.<br/><br/>
                    Referral Code: {referralCode}<br/>
                    Sign up: {referralLink}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-6">
          {/* Progress to Next Reward */}
          <Card>
            <CardHeader>
              <CardTitle>Your Progress</CardTitle>
              <CardDescription>
                Track your progress towards the next reward
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress to next reward</span>
                  <span>{stats?.completedReferrals || 0} / 10 referrals</span>
                </div>
                <Progress value={progressPercentage} className="w-full" />
              </div>
              
              {stats && stats.completedReferrals > 0 && (
                <div className="text-center">
                  <Badge variant="secondary">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {stats.completedReferrals} successful referrals!
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Rewards Tiers */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Reward Tiers</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {rewards.map((reward, index) => {
                const Icon = reward.icon;
                const achieved = stats ? stats.completedReferrals >= reward.referrals : false;
                
                return (
                  <Card key={index} className={`text-center ${achieved ? 'border-green-500 bg-green-50' : ''}`}>
                    <CardHeader>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                        achieved ? 'bg-green-500 text-white' : 'bg-muted'
                      }`}>
                        {achieved ? <CheckCircle className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                      </div>
                      <CardTitle className="text-lg">{reward.referrals} Referrals</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="font-medium">
                        {reward.reward}
                      </CardDescription>
                      {achieved && (
                        <Badge variant="secondary" className="mt-2">
                          Achieved!
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tracking" className="space-y-6">
          {/* Conversion Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Conversion Statistics</CardTitle>
              <CardDescription>
                Track how your referrals are performing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{stats?.totalReferrals || 0}</div>
                  <div className="text-sm text-muted-foreground">Total Invited</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{conversionRate.toFixed(1)}%</div>
                  <div className="text-sm text-muted-foreground">Conversion Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{stats?.totalRewards || 0}</div>
                  <div className="text-sm text-muted-foreground">Days Earned</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Referral List */}
          <Card>
            <CardHeader>
              <CardTitle>Your Referrals</CardTitle>
              <CardDescription>
                Track the status of each referral
              </CardDescription>
            </CardHeader>
            <CardContent>
              {stats && stats.referrals.length > 0 ? (
                <div className="space-y-3">
                  {stats.referrals.map((referral) => (
                    <div key={referral.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          referral.status === 'completed' ? 'bg-green-500' : 
                          referral.status === 'pending' ? 'bg-yellow-500' : 'bg-gray-500'
                        }`} />
                        <div>
                          <div className="font-medium">{referral.referred.name || referral.referred.email}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(referral.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={
                          referral.status === 'completed' ? 'default' : 
                          referral.status === 'pending' ? 'secondary' : 'outline'
                        }>
                          {referral.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          +{referral.reward} days
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No referrals yet. Start sharing your referral link!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}