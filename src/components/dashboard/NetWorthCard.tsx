import { useState } from 'react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';
import { useAsync } from '../../hooks/useAsync';
import { fetchNetWorth } from '../../services/portfolioService';
import { formatCurrency, formatPercent } from '../../utils/format';
import { Skeleton } from '../ui/Skeleton';

const RANGES = ['1D', '1W', '1M', 'ALL'] as const

const NetWorthCard = () => {
  const [isHidden, setIsHidden] = useState(false)
  const [range, setRange] = useState<(typeof RANGES)[number]>('ALL')
  const { data, loading, error } = useAsync(fetchNetWorth)

  if (error) {
    return (
      <div className="bg-card rounded-(--radius-card) border border-line p-6 flex items-center justify-center min-h-55">
        <p className="text-sm text-loss">We couldn't load your net worth. Try refreshing.</p>
      </div>
    )
  }

  const hasProfit = (data?.gainLoss ?? 0) >= 0
  const chartColor = hasProfit ? '#059A83' : '#BF221C'

  return (
    <div className="bg-card rounded-(--radius-card) border border-line p-6 shadow-(--shadow-card) flex flex-col">
      <div className="flex items-start justify-between mb-1">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-muted">Total net worth</span>
          <button
            onClick={() => setIsHidden((prev) => !prev)}
            className="text-faint hover:text-muted transition-colors"
            aria-label={isHidden ? 'Show balance' : 'Hide balance'}
          >
            {isHidden ? 
              <svg className='cursor-pointer' width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg> :
              <svg className='cursor-pointer' width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            }
          </button>
        </div>

        <div className="flex items-center gap-0.5 bg-fill rounded-full p-0.5">
          {RANGES.map((item) => (
            <button
              key={item}
              onClick={() => setRange(item)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${range === item ? 'bg-card text-primary shadow-sm' : 'text-faint hover:text-muted cursor-pointer'}`}>
              {item}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <>
          <Skeleton className="h-9 w-44 mb-2 mt-2" />
          <Skeleton className="h-4 w-28 mb-6" />
          <Skeleton className="h-24 w-full" />
        </>
      ) : (
        <>
          <div className="flex items-baseline gap-3 mt-1.5">
            <span className="tnum text-[28px] leading-none font-bold text-ink">
              {isHidden ? '********' : formatCurrency(data?.value ?? 0)}
            </span>
            {!isHidden && (
              <span className={`tnum flex items-center gap-0.5 text-sm font-semibold ${hasProfit ? 'text-success' : 'text-loss'}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  {hasProfit ? (
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  ) : (
                    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
                  )}
                </svg>
                {formatPercent(data?.gainLossPercent ?? 0)}
              </span>
            )}
          </div>

          {!isHidden && (
            <p className="tnum text-[13px] text-faint mt-1.5">
              {hasProfit ? '+' : ''}
              {formatCurrency(data?.gainLoss ?? 0)} all-time return
            </p>
          )}

          <div className="h-24 mt-4 -mx-1">
            {isHidden ? (
              <div className="h-full w-full rounded-lg bg-fill/60 flex items-center justify-center">
                <span className="text-xs text-faint">Balance hidden</span>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data?.history ?? []} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
                  <defs>
                    <linearGradient id="nwFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chartColor} stopOpacity={0.18} />
                      <stop offset="100%" stopColor={chartColor} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <YAxis hide domain={['dataMin - 500', 'dataMax + 500']} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={chartColor}
                    strokeWidth={2.5}
                    fill="url(#nwFill)"
                    isAnimationActive
                    animationDuration={900}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default NetWorthCard