import { useMemo, useState } from 'react'
import { useAsync } from '../../hooks/useAsync'
import { fetchTransactions } from '../../services/portfolioService'
import { formatCurrency, formatDate } from '../../utils/format'
import { Skeleton } from '../ui/Skeleton'
import type { Transaction, TransactionType } from '../../types'

const statusMap = {
  COMPLETED: {
    label: 'Completed',
    className: 'bg-primary-light text-primary',
  },
  PENDING: {
    label: 'Pending',
    className: 'bg-pending-tint text-pending',
  },
  FAILED: {
    label: 'Failed',
    className: 'bg-loss-tint text-loss',
  },
}

const filters: { label: string, value: TransactionType | 'ALL' }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Buy', value: 'BUY' },
  { label: 'Sell', value: 'SELL' },
]

const TransactionRow=({ transaction }: { transaction: Transaction })=> {
  const isBuy = transaction.type === 'BUY'
  const isPending = transaction.status === 'PENDING'
  const isFailed = transaction.status === 'FAILED'

  const { label, className } = statusMap[transaction.status]

  const amountColor = isBuy ? 'text-loss' : 'text-success'
  const iconStyle = isBuy ? 'bg-primary-light text-primary' : 'bg-loss-tint text-loss'

  return (
    <div
      className={`flex items-center gap-3.5 py-3.5 border-b border-line last:border-0 ${isFailed ? 'opacity-60' : ''}`}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${iconStyle}`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          {isBuy ? (
            <>
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </>
          ) : (
            <>
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="5 12 12 19 19 12" />
            </>
          )}
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-ink truncate">
          {isBuy ? 'Buy' : 'Sell'} {transaction.name}
        </p>

        <p className="tnum text-xs text-faint mt-0.5">
          {formatDate(transaction.date)} · {transaction.shares} shares
        </p>
      </div>

      <div className="text-right shrink-0">
        {isPending ? (
          <p className="text-sm font-semibold text-pending">Processing</p>
        ) : (
          <p className={`tnum text-sm font-bold ${amountColor}`}>
            {isBuy ? '−' : '+'}
            {formatCurrency(transaction.totalAmount)}
          </p>
        )}

        <span
          className={`inline-block mt-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${className}`}
        >
          {label}
        </span>
      </div>
    </div>
  )
}

const OrdersList=()=>{
  const [activeFilter, setActiveFilter] = useState<TransactionType | 'ALL'>('ALL')

  const { data, loading, error } = useAsync(fetchTransactions)

  const transactions = useMemo(() => {
    if (!data) return []

    if (activeFilter === 'ALL') {
      return data
    }

    return data.filter((transaction) => transaction.type === activeFilter)
  }, [data, activeFilter])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${activeFilter === filter.value ? 'bg-primary text-white shadow-sm' : 'bg-fill text-muted hover:bg-primary-light hover:text-primary'}`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-3.5 border-b border-line py-3.5">
              <Skeleton className="h-10 w-10 rounded-full shrink-0" />

              <div className="flex-1">
                <Skeleton className="mb-2 h-4 w-36" />
                <Skeleton className="h-3 w-24" />
              </div>

              <div className="text-right">
                <Skeleton className="mb-1.5 ml-auto h-4 w-20" />
                <Skeleton className="ml-auto h-4 w-16" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <p className="py-6 text-center text-sm text-loss">
          We couldn't load your orders. Try refreshing.
        </p>
      ) : transactions.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm font-medium text-muted">
            No {activeFilter.toLowerCase()} orders yet
          </p>

          <p className="mt-1 text-xs text-faint">
            Your transactions will appear here.
          </p>
        </div>
      ) : (
        <div>
          {transactions.map((transaction) => (
            <TransactionRow
              key={transaction.id}
              transaction={transaction}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default OrdersList