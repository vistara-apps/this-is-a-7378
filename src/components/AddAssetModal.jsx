import React, { useState } from 'react';
import { X, Search, Plus } from 'lucide-react';
import { usePortfolio } from '../contexts/PortfolioContext';
import ActionStatus from './ActionStatus';

const AddAssetModal = ({ onClose }) => {
  const { addToPortfolio } = usePortfolio();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('idle');

  const popularAssets = [
    { symbol: 'BTC', name: 'Bitcoin', icon: '₿', price: 45000 },
    { symbol: 'ETH', name: 'Ethereum', icon: 'Ξ', price: 2800 },
    { symbol: 'SOL', name: 'Solana', icon: '◎', price: 90 },
    { symbol: 'ADA', name: 'Cardano', icon: '₳', price: 0.45 },
    { symbol: 'DOT', name: 'Polkadot', icon: '●', price: 7.2 },
    { symbol: 'MATIC', name: 'Polygon', icon: '⬟', price: 0.85 },
  ];

  const filteredAssets = popularAssets.filter(asset =>
    asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    asset.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddAsset = async () => {
    if (!selectedAsset || !amount) return;

    try {
      setStatus('pending');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const assetAmount = parseFloat(amount);
      const assetValue = assetAmount * selectedAsset.price;

      addToPortfolio({
        symbol: selectedAsset.symbol,
        name: selectedAsset.name,
        amount: assetAmount,
        value: assetValue,
        change24h: (Math.random() - 0.5) * 10, // Random change for demo
        icon: selectedAsset.icon
      });

      setStatus('success');
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg card p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Add Crypto Asset</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search cryptocurrencies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-surface border border-white/20 rounded-md focus:border-primary focus:outline-none text-white"
            />
          </div>

          {/* Asset selection */}
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {filteredAssets.map((asset) => (
              <button
                key={asset.symbol}
                onClick={() => setSelectedAsset(asset)}
                className={`w-full p-3 rounded-md border transition-colors text-left ${
                  selectedAsset?.symbol === asset.symbol
                    ? 'border-primary bg-primary/10'
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{asset.icon}</span>
                    <div>
                      <div className="font-medium">{asset.name}</div>
                      <div className="text-sm text-gray-400">{asset.symbol}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">${asset.price.toLocaleString()}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Amount input */}
          {selectedAsset && (
            <div className="space-y-3">
              <label className="block text-sm font-medium">
                Amount of {selectedAsset.symbol}
              </label>
              <input
                type="number"
                step="any"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 bg-surface border border-white/20 rounded-md focus:border-primary focus:outline-none text-white"
              />
              {amount && (
                <p className="text-sm text-gray-400">
                  Total value: ${(parseFloat(amount) * selectedAsset.price).toLocaleString()}
                </p>
              )}
            </div>
          )}

          {/* Action button */}
          <ActionStatus 
            status={status}
            variant="modal"
            pendingText="Adding asset..."
            successText="Asset added successfully!"
            errorText="Failed to add asset"
            onRetry={handleAddAsset}
          >
            <button
              onClick={handleAddAsset}
              disabled={!selectedAsset || !amount}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="w-4 h-4" />
              Add to Portfolio
            </button>
          </ActionStatus>
        </div>
      </div>
    </div>
  );
};

export default AddAssetModal;