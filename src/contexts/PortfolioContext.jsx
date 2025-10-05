import React, { createContext, useContext, useState, useEffect } from 'react';

const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState([]);
  const [loading, setLoading] = useState(false);
  const [prices, setPrices] = useState({});

  // Mock portfolio data
  useEffect(() => {
    const mockPortfolio = [
      {
        id: '1',
        symbol: 'BTC',
        name: 'Bitcoin',
        amount: 0.5,
        value: 22500,
        change24h: 2.5,
        icon: '₿'
      },
      {
        id: '2',
        symbol: 'ETH',
        name: 'Ethereum',
        amount: 3.2,
        value: 5600,
        change24h: -1.2,
        icon: 'Ξ'
      },
      {
        id: '3',
        symbol: 'SOL',
        name: 'Solana',
        amount: 15,
        value: 1350,
        change24h: 8.7,
        icon: '◎'
      }
    ];
    setPortfolio(mockPortfolio);
  }, []);

  const addToPortfolio = (asset) => {
    setPortfolio(prev => [...prev, { ...asset, id: Date.now().toString() }]);
  };

  const removeFromPortfolio = (id) => {
    setPortfolio(prev => prev.filter(asset => asset.id !== id));
  };

  const updatePortfolio = (id, updates) => {
    setPortfolio(prev => prev.map(asset => 
      asset.id === id ? { ...asset, ...updates } : asset
    ));
  };

  return (
    <PortfolioContext.Provider value={{
      portfolio,
      loading,
      prices,
      addToPortfolio,
      removeFromPortfolio,
      updatePortfolio,
      setPrices
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};