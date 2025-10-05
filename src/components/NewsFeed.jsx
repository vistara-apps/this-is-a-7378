import React, { useState } from 'react';
import { ExternalLink, Clock, TrendingUp } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const NewsFeed = ({ variant = 'compact' }) => {
  const [news] = useState([
    {
      id: 1,
      title: "Bitcoin Breaks $45k Resistance Level",
      summary: "BTC shows strong momentum as institutional buying continues",
      url: "#",
      publishedAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      source: "CryptoNews",
      coinSymbol: "BTC",
      sentiment: "positive"
    },
    {
      id: 2,
      title: "Ethereum Layer 2 Solutions See Record Usage",
      summary: "L2 networks process 10x more transactions than mainnet",
      url: "#",
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      source: "DeFi Pulse",
      coinSymbol: "ETH",
      sentiment: "positive"
    },
    {
      id: 3,
      title: "Solana Network Upgrade Improves Performance",
      summary: "New validator improvements reduce transaction costs",
      url: "#",
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      source: "Solana Labs",
      coinSymbol: "SOL",
      sentiment: "positive"
    },
    {
      id: 4,
      title: "Market Analysis: Altcoin Season Indicators",
      summary: "Technical analysis suggests potential alt season ahead",
      url: "#",
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
      source: "CoinDesk",
      coinSymbol: "GENERAL",
      sentiment: "neutral"
    }
  ]);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Portfolio News</h3>
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <TrendingUp className="w-3 h-3" />
          Live
        </div>
      </div>

      <div className="space-y-4">
        {news.map((article) => (
          <div key={article.id} className="border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`inline-block w-2 h-2 rounded-full ${
                    article.coinSymbol === 'BTC' ? 'bg-orange-500' :
                    article.coinSymbol === 'ETH' ? 'bg-blue-500' :
                    article.coinSymbol === 'SOL' ? 'bg-purple-500' :
                    'bg-gray-500'
                  }`} />
                  <span className="text-xs font-mono text-gray-400">{article.coinSymbol}</span>
                </div>
                
                <h4 className="font-medium text-white text-sm leading-tight mb-1">
                  {article.title}
                </h4>
                
                {variant === 'detailed' && (
                  <p className="text-xs text-gray-400 mb-2 line-clamp-2">
                    {article.summary}
                  </p>
                )}
                
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{formatDistanceToNow(article.publishedAt, { addSuffix: true })}</span>
                  <span>•</span>
                  <span>{article.source}</span>
                </div>
              </div>

              <a 
                href={article.url}
                className="p-1 hover:bg-white/10 rounded transition-colors flex-shrink-0"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-3 h-3 text-gray-400" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 text-sm text-gray-400 hover:text-white transition-colors">
        View All News →
      </button>
    </div>
  );
};

export default NewsFeed;