import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Zap, Lock, TrendingUp, AlertTriangle, Target, Sparkles } from 'lucide-react';
import ActionStatus from './ActionStatus';

const AIInsights = () => {
  const [paid, setPaid] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('idle');
  const { createSession } = usePaymentContext();

  const freeInsights = [
    {
      type: 'trend',
      title: 'Portfolio Diversification',
      content: 'Your portfolio is 76% in Bitcoin. Consider diversifying.',
      icon: TrendingUp,
      severity: 'warning'
    },
    {
      type: 'risk',
      title: 'Market Volatility Alert',
      content: 'High correlation between your holdings detected.',
      icon: AlertTriangle,
      severity: 'error'
    }
  ];

  const premiumInsights = [
    {
      type: 'recommendation',
      title: 'AI Recommendation',
      content: 'Based on market analysis, consider taking profits on SOL (up 8.7%) and accumulating ETH during the current dip.',
      icon: Target,
      severity: 'success'
    },
    {
      type: 'analysis',
      title: 'Deep Analysis',
      content: 'Your portfolio shows strong potential for Q1 2024. BTC position is well-timed with institutional adoption trends.',
      icon: Sparkles,
      severity: 'info'
    },
    {
      type: 'timing',
      title: 'Market Timing',
      content: 'Optimal rebalancing window detected. Consider reducing BTC exposure by 15% and increasing altcoin allocation.',
      icon: TrendingUp,
      severity: 'warning'
    }
  ];

  const handleUnlockPremium = async () => {
    try {
      setPaymentStatus('pending');
      await createSession('$0.01'); // Premium insights cost
      setPaid(true);
      setPaymentStatus('success');
    } catch (error) {
      console.error('Payment failed:', error);
      setPaymentStatus('error');
    }
  };

  const getSeverityStyles = (severity) => {
    switch (severity) {
      case 'success':
        return 'bg-success/20 text-success border-success/30';
      case 'warning':
        return 'bg-warning/20 text-warning border-warning/30';
      case 'error':
        return 'bg-error/20 text-error border-error/30';
      default:
        return 'bg-secondary/20 text-secondary border-secondary/30';
    }
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" />
          AI Insights
        </h3>
        <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">
          Beta
        </span>
      </div>

      <div className="space-y-4">
        {/* Free insights */}
        {freeInsights.map((insight, index) => (
          <div key={index} className={`p-4 rounded-lg border ${getSeverityStyles(insight.severity)}`}>
            <div className="flex items-start gap-3">
              <insight.icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-sm mb-1">{insight.title}</h4>
                <p className="text-xs opacity-90">{insight.content}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Premium insights */}
        {paid ? (
          premiumInsights.map((insight, index) => (
            <div key={index} className={`p-4 rounded-lg border ${getSeverityStyles(insight.severity)}`}>
              <div className="flex items-start gap-3">
                <insight.icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm mb-1">{insight.title}</h4>
                  <p className="text-xs opacity-90">{insight.content}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="border border-white/20 rounded-lg p-4 text-center space-y-3">
            <div className="flex justify-center">
              <Lock className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <h4 className="font-medium text-sm mb-1">Premium AI Analysis</h4>
              <p className="text-xs text-gray-400 mb-3">
                Unlock advanced insights, personalized recommendations, and market timing signals
              </p>
            </div>

            <ActionStatus 
              status={paymentStatus}
              onRetry={handleUnlockPremium}
              pendingText="Processing payment..."
              successText="Premium unlocked!"
              errorText="Payment failed"
            >
              <button 
                onClick={handleUnlockPremium}
                className="btn-primary text-xs w-full flex items-center justify-center gap-2"
              >
                <Zap className="w-3 h-3" />
                Unlock for $0.01
              </button>
            </ActionStatus>

            <p className="text-xs text-gray-500">
              Pay with crypto • No subscription required
            </p>
          </div>
        )}
      </div>

      {paid && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-xs text-success text-center">
            ✨ Premium AI insights activated
          </p>
        </div>
      )}
    </div>
  );
};

export default AIInsights;