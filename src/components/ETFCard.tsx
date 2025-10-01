import React from 'react';
import type { ETF } from '../services/mockMarket';

const percent = (current: number, prev?: number) =>
  prev ? (((current - prev) / prev) * 100).toFixed(2) : '0.00';

export const ETFCard: React.FC<{ e: ETF }> = ({ e }) => {
  const diff = e.prevPrice !== undefined ? +(e.price - e.prevPrice).toFixed(2) : 0;
  const p = percent(e.price, e.prevPrice);
  const isUp = diff > 0;
  return (
    <div className="p-3 border border-blue-300 rounded shadow-sm flex justify-between items-center">
      <div>
        <div className="font-semibold">
          {e.symbol} - <span className="text-xs text-yellow-500">{e.name}</span>
        </div>
        <div>{e.price.toFixed(2)}</div>
      </div>

      <div className="text-right">
        <div className={`text-sm ${isUp ? 'text-green-600' : 'text-red-600'}`}>
          {isUp ? '▲' : '▼'} {diff.toFixed(2)}
        </div>
        <div className="text-xs text-gray-500">{p}%</div>
      </div>
    </div>
  );
};
