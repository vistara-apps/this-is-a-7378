import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import AuthEntry from './components/AuthEntry';
import { UserProvider } from './contexts/UserContext';
import { PortfolioProvider } from './contexts/PortfolioContext';

function App() {
  const { isConnected } = useAccount();
  const [user, setUser] = useState(null);

  // Simulate user authentication state
  useEffect(() => {
    if (isConnected) {
      setUser({
        id: '1',
        email: 'demo@cryptonoodles.com',
        subscriptionTier: 'basic'
      });
    } else {
      setUser(null);
    }
  }, [isConnected]);

  return (
    <UserProvider value={{ user, setUser }}>
      <PortfolioProvider>
        <div className="min-h-screen bg-background">
          {user ? (
            <AppShell>
              <Dashboard />
            </AppShell>
          ) : (
            <AuthEntry />
          )}
        </div>
      </PortfolioProvider>
    </UserProvider>
  );
}

export default App;