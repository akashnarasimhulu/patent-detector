'use client';

import { useState } from 'react';
import { LogOut, Zap, User, Mail, Key, Lock, Brain, Wallet } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [walletConnected, setWalletConnected] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const disconnectWallet = () => {
    // Logic to disconnect wallet
    setWalletConnected(false);
  };

  const handleConnectWallet = () => {
    // Logic to connect wallet
    setWalletConnected(true);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">Not Authenticated</h2>
          <p className="text-muted-foreground mb-6">Please log in to access your profile.</p>
          <Link href="/">
            <Button>Go Home</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-40">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Profile</h1>
              <p className="text-muted-foreground text-sm mt-1">Manage your account settings</p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="gap-2 bg-transparent">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="md:col-span-2 space-y-6">
            {/* Account Info Card */}
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <User className="w-5 h-5" />
                Account Information
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="text-sm text-muted-foreground block mb-2">Email</label>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{user?.email}</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground block mb-2">Name</label>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{user?.name || 'Not set'}</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground block mb-2">User ID</label>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border">
                    <Key className="w-4 h-4 text-muted-foreground" />
                    <span className="font-mono text-sm">{user?.id}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* ML Features Card */}
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Brain className="w-5 h-5" />
                ML-Powered Analysis
              </h2>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
                  <p className="text-sm text-primary font-medium mb-2">Advanced Similarity Detection</p>
                  <p className="text-sm text-muted-foreground">Uses TF-IDF, Cosine Similarity, and Semantic Analysis</p>
                </div>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent gap-2">
                    <Zap className="w-4 h-4" />
                    View Analysis Metrics
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent gap-2">
                    <Brain className="w-4 h-4" />
                    ML Model Status
                  </Button>
                </div>
              </div>
            </Card>

            {/* Security Card */}
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Security
              </h2>

              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Change Password
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Two-Factor Authentication
                </Button>
                <Button variant="outline" className="w-full justify-start text-destructive bg-transparent">
                  Delete Account
                </Button>
              </div>
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Stats Card */}
            <Card className="p-6 bg-card border border-border">
              <h3 className="font-bold mb-4">Your Statistics</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground text-sm">Total Ideas</p>
                  <p className="text-3xl font-bold">0</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Protected Ideas</p>
                  <p className="text-3xl font-bold text-green-400">0</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Average Similarity</p>
                  <p className="text-3xl font-bold">0%</p>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6 bg-card border border-border">
              <h3 className="font-bold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link href="/dashboard">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Go to Dashboard
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Homepage
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
