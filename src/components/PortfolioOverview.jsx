import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { usePortfolio } from '../contexts/PortfolioContext';

const PortfolioOverview = () => {
  const { portfolio } = usePortfolio();

  // Mock chart data
  const chartData = [
    { time: '00:00', value: 28000 },
    { time: '04:00', value: 28500 },
    { time: '08:00', value: 29200 },
    { time: '12:00', value: 28800 },
    { time: '16:00', value: 29450 },
    { time: '20:00', value: 29450 },
  ];

  const totalValue = portfolio.reduce((sum, asset) => sum + asset.value, 0);

  return (
    <div className="card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Portfolio Performance</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold">${totalValue.toLocaleString()}</span>
          <span className="text-success text-sm">+2.1% (24h)</span>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="time" 
              stroke="#9CA3AF"
              fontSize={12}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#374151', 
                border: '1px solid #6B7280',
                borderRadius: '8px',
                color: '#fff'
              }}
              formatter={(value) => [`$${value.toLocaleString()}`, 'Portfolio Value']}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="hsl(142, 90%, 52%)" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: 'hsl(142, 90%, 52%)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PortfolioOverview;