import { useState, useMemo } from 'react';
import { useAsync } from '../../hooks/useAsync';
import { fetchHoldings } from '../../services/portfolioService';
import { formatCurrency, formatPercent, formatShares } from '../../utils/format';
import { HoldingCardSkeleton } from '../ui/Skeleton';
import type { HoldingWithMetrics } from '../../types';

const TICKER_COLORS: Record<string, string> = {
  AAPL: '#059A83',
  GOOGL: '#00B6DF',
  TSLA: '#BF221C',
  JNJ: '#10AE17',
  JPM: '#7B79C9',
  AMZN: '#C77700',
  NVDA: '#92A29F',
  PFE: '#00323D',
  V: '#059A83',
};

const HoldingCard = ({ holding }: { holding: HoldingWithMetrics }) => {
  const hasProfit = holding.gainLossAmount >= 0;
  const color = TICKER_COLORS[holding.ticker] || '#687D7A';

  return (
    <div className="group bg-card rounded-(--radius-inner) border border-line p-4 flex items-center gap-3.5 hover:border-primary/30 hover:shadow-(--shadow-card) transition-all duration-200">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-[13px] font-bold shrink-0"
        style={{ backgroundColor: `${color}14`, color }}
      >
        {holding.ticker.slice(0, 2)}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-bold text-ink truncate">{holding.ticker}</p>
          {holding.priceUnavailable && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-md font-semibold bg-fill text-faint shrink-0 uppercase tracking-wide">
              Price N/A
            </span>
          )}
        </div>
        <p className="text-xs text-muted truncate mt-0.5">{holding.name}</p>
        <p className="tnum text-[11px] text-faint mt-1">
          {formatShares(holding.shares)} shares · {formatCurrency(holding.avgCost)} avg
        </p>
      </div>

      <div className="text-right shrink-0">
        {holding.priceUnavailable ? (
          <p className="text-sm font-medium text-faint">Unavailable</p>
        ) : (
          <>
            <p className="tnum text-sm font-bold text-ink">{formatCurrency(holding.currentValue)}</p>
            <p className={`tnum text-xs font-semibold mt-1 ${hasProfit ? 'text-success' : 'text-loss'}`}>
              {hasProfit ? '+' : ''}
              {formatCurrency(holding.gainLossAmount)}
            </p>
            <p className={`tnum text-[11px] mt-0.5 ${hasProfit ? 'text-success' : 'text-loss'}`}>
              {formatPercent(holding.gainLossPercent)}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

const ALL_SECTORS = 'All';

const HoldingsList = () => {
  const [search, setSearch] = useState('');
  const [activeSector, setActiveSector] = useState(ALL_SECTORS);
  const { data, loading, error } = useAsync(fetchHoldings);

  const sectors = useMemo(() => {
    if (!data) return [ALL_SECTORS];
    return [ALL_SECTORS, ...Array.from(new Set(data.map((h) => h.sector)))];
  }, [data]);

  const filteredHoldings = useMemo(() => {
    if (!data) return [];
    return data.filter((holding) => {
      const searchTerm = search?.toLowerCase();
      const matchesSearch = !searchTerm || holding.ticker?.toLowerCase().includes(searchTerm) || holding.name.toLowerCase().includes(searchTerm);
      const matchesSector = activeSector === ALL_SECTORS || holding.sector === activeSector;
      return matchesSearch && matchesSector;
    });
  }, [data, search, activeSector]);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-faint pointer-events-none">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search by ticker or company"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-(--radius-inner) text-sm bg-fill border border-line text-ink placeholder:text-faint outline-none focus:border-primary focus:bg-card transition-colors"
        />
      </div>

      <div className="flex gap-2 flex-wrap">
        {sectors.map((sector) => (
          <button
            key={sector}
            onClick={() => setActiveSector(sector)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${activeSector === sector ? 'bg-primary text-white shadow-sm' : 'bg-fill text-muted hover:bg-primary-light hover:text-primary'}`}
          >
            {sector}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, index) => <HoldingCardSkeleton key={index} />)}
        </div>
      ) : error ? (
        <p className="text-sm py-6 text-center text-loss">We couldn't load your holdings. Try refreshing.</p>
      ) : filteredHoldings.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm font-medium text-muted">No holdings found"</p>
          <p className="text-xs text-faint mt-1">Try changing your search or the selected sector.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredHoldings?.map((holding) => <HoldingCard key={holding.id} holding={holding} />)}
        </div>
      )}
    </div>
  );
}

export default HoldingsList