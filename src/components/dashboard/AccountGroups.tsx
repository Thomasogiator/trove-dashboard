import { useAsync } from '../../hooks/useAsync'
import { fetchAccountGroups } from '../../services/portfolioService'
import { formatCurrency } from '../../utils/format'
import { CardSkeleton } from '../ui/Skeleton'

const AccountGroups =()=> {
  const { data, loading, error } = useAsync(fetchAccountGroups)

  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Array.from({ length: 5 }).map((_, index) => <CardSkeleton key={index} />)}
      </div>
    )
  }

  if (error) {
    return <p className="text-sm text-loss">We couldn't load your accounts. Try refreshing.</p>
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {data?.map((group) => (
        <div key={group.sector} className="group bg-card rounded-(--radius-inner) border border-line p-4 flex flex-col gap-2 shadow-(--shadow-card) hover:shadow-(--shadow-lift) hover:-translate-y-0.5 transition-all duration-200">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: group.color }} />
            <span className="text-xs font-medium text-muted truncate">{group.sector}</span>
          </div>
          <p className="tnum text-[17px] font-bold text-ink leading-none">
            {formatCurrency(group.totalValue)}
          </p>
          <p className="text-xs text-faint">
            {group.positions} position{group.positions !== 1 ? 's' : ''}
          </p>
        </div>
      ))}
    </div>
  )
}

export default AccountGroups