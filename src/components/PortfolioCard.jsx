import React from 'react';
import { TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';

const PortfolioCard = ({ asset, variant = 'default' }) => {
  const isPositive = asset.change24h >= 0;
  const currentPrice = asset.value / asset.amount;

  return (
    <div className={`card p-4 hover:bg-surface/80 transition-colors duration-fast ${
      variant === 'positive' ? 'border-success/30' : 
      variant === 'negative' ? 'border-error/30' : ''
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-background font-bold text-lg">
            {asset.icon}
          </div>
          
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-white">{asset.name}</h3>
              <span className="text-gray-400 text-sm font-mono">{asset.symbol}</span>
            </div>
            <p className="text-sm text-gray-400">
              {asset.amount} {asset.symbol} × ${currentPrice.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-lg font-semibold text-white">
            ${asset.value.toLocaleString()}
          </p>
          <div className={`flex items-center gap-1 text-sm ${
            isPositive ? 'text-success' : 'text-error'
          }`}>
            {isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
          </div>
        </div>

        <button className="p-2 hover:bg-white/10 rounded-md transition-colors">
          <MoreHorizontal className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    </div>
  );
};

export default PortfolioCard;