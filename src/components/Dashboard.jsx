import React, { useState } from 'react';
import PortfolioOverview from './PortfolioOverview';
import PortfolioCard from './PortfolioCard';
import NewsFeed from './NewsFeed';
import AIInsights from './AIInsights';
import AddAssetModal from './AddAssetModal';
import { usePortfolio } from '../contexts/PortfolioContext';
import { Plus, TrendingUp, TrendingDown, DollarSign, Zap } from 'lucide-react';

const Dashboard = () => {
  const { portfolio } = usePortfolio();
  const [showAddModal, setShowAddModal] = useState(false);

  const totalValue = portfolio.reduce((sum, asset) => sum + asset.value, 0);
  const totalChange = portfolio.reduce((sum, asset) => sum + (asset.value * asset.change24h / 100), 0);
  const changePercentage = totalValue > 0 ? (totalChange / totalValue) * 100 : 0;

  const stats = [
    {
      name: 'Total Portfolio Value',
      value: `$${totalValue.toLocaleString()}`,
      change: `${changePercentage >= 0 ? '+' : ''}${changePercentage.toFixed(2)}%`,
      changeType: changePercentage >= 0 ? 'positive' : 'negative',
      icon: DollarSign,
    },
    {
      name: 'Best Performer',
      value: portfolio.length > 0 ? portfolio.reduce((best, asset) => asset.change24h > best.change24h ? asset : best).symbol : 'N/A',
      change: portfolio.length > 0 ? `+${Math.max(...portfolio.map(a => a.change24h)).toFixed(2)}%` : '0%',
      changeType: 'positive',
      icon: TrendingUp,
    },
    {
      name: 'Holdings Count',
      value: portfolio.length.toString(),
      change: 'assets',
      changeType: 'neutral',
      icon: Zap,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stats overview */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-400">{stat.name}</p>
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className={`text-sm ${
                  stat.changeType === 'positive' ? 'text-success' : 
                  stat.changeType === 'negative' ? 'text-error' : 'text-gray-400'
                }`}>
                  {stat.change}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${
                stat.changeType === 'positive' ? 'bg-success/20' : 
                stat.changeType === 'negative' ? 'bg-error/20' : 'bg-gray-600/20'
              }`}>
                <stat.icon className={`w-6 h-6 ${
                  stat.changeType === 'positive' ? 'text-success' : 
                  stat.changeType === 'negative' ? 'text-error' : 'text-gray-400'
                }`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Portfolio section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Your Portfolio</h2>
            <button 
              onClick={() => setShowAddModal(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Asset
            </button>
          </div>

          <PortfolioOverview />

          <div className="space-y-4">
            {portfolio.map((asset) => (
              <PortfolioCard key={asset.id} asset={asset} />
            ))}
            
            {portfolio.length === 0 && (
              <div className="card p-8 text-center">
                <p className="text-gray-400 mb-4">No assets in your portfolio yet</p>
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="btn-primary"
                >
                  Add Your First Asset
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <AIInsights />
          <NewsFeed />
        </div>
      </div>

      {/* Add Asset Modal */}
      {showAddModal && (
        <AddAssetModal onClose={() => setShowAddModal(false)} />
      )}
    </div>
  );
};

export default Dashboard;