import React from 'react';
import { useMarket } from '../hooks/useMarket';
import { ETFCard } from '../components/ETFCard';

export const Feed: React.FC = () => {
  const etfs = useMarket();

  return (
    <div className="px-48 py-12 space-y-4">
      <h2 className="text-xl font-bold text-center mb-8 mt-0">Live ETF Feed (mock)</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {etfs.map((e) => (
          <ETFCard key={e.symbol} e={e} />
        ))}
      </div>
    </div>
  );
};
