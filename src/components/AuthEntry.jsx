import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, TrendingUp, Shield, Bell } from 'lucide-react';

const AuthEntry = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-surface flex items-center justify-center p-4">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Hero content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-6xl font-bold">
              <span className="gradient-text">Crypto Noodles</span>
            </h1>
            <p className="text-xl text-gray-300">
              🍜 Slurp up crypto insights with AI-powered portfolio tracking
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-surface/50 border border-white/10">
              <div className="p-2 rounded-md bg-primary/20">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Smart Portfolio Tracking</h3>
                <p className="text-sm text-gray-400">Track your crypto holdings across all exchanges</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-lg bg-surface/50 border border-white/10">
              <div className="p-2 rounded-md bg-accent/20">
                <Zap className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold">AI-Powered Analysis</h3>
                <p className="text-sm text-gray-400">Get data-driven insights and recommendations</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-lg bg-surface/50 border border-white/10">
              <div className="p-2 rounded-md bg-secondary/20">
                <Bell className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold">Real-time News</h3>
                <p className="text-sm text-gray-400">Stay updated with portfolio-relevant news</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Connect wallet */}
        <div className="flex flex-col items-center space-y-8">
          <div className="card p-8 w-full max-w-md text-center space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold">Get Started</h2>
              <p className="text-gray-400">Connect your wallet to start tracking your crypto portfolio</p>
            </div>

            <div className="space-y-4">
              <ConnectButton />
              
              <div className="text-xs text-gray-500 space-y-1">
                <p>🔒 Secure wallet connection</p>
                <p>💰 Pay-per-use for premium features</p>
                <p>🚀 Start with free portfolio tracking</p>
              </div>
            </div>
          </div>

          <div className="text-center space-y-2">
            <p className="text-sm text-gray-400">No account needed - just connect and start!</p>
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <Shield className="w-3 h-3" />
              <span>Your keys, your crypto, your data</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthEntry;