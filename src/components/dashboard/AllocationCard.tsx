import { useAsync } from '../../hooks/useAsync'
import { fetchSectorAllocation } from '../../services/portfolioService'
import { Skeleton } from '../ui/Skeleton'

const AllocationCard=()=>{
  const { data, loading, error } = useAsync(fetchSectorAllocation)

  if (error) {
    return (
      <div className="bg-card rounded-(--radius-card) border border-line p-6">
        <p className="text-sm text-loss">We couldn't load your allocation. Try refreshing.</p>
      </div>
    )
  }

  return (
    <div className="bg-card rounded-(--radius-card) border border-line p-6 shadow-(--shadow-card)">
      <h3 className="text-[13px] font-medium text-muted mb-5">Asset allocation</h3>

      {loading ? (
        <>
          <Skeleton className="h-3.5 rounded-full mb-6" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center gap-2">
                <Skeleton className="w-2.5 h-2.5 rounded-full shrink-0" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="flex rounded-full overflow-hidden h-3.5 gap-0.75 mb-6">
            {(data ?? []).map((item) => (
              <div
                key={item.sector}
                className="transition-all duration-500 hover:opacity-80"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.color,
                  minWidth: item.percentage > 1 ? 4 : 0,
                }}
                title={`${item.sector}: ${item.percentage.toFixed(1)}%`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-4">
            {(data ?? []).map((item) => (
              <div key={item.sector} className="flex items-center gap-2.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <div className="flex items-baseline gap-1.5 min-w-0">
                  <span className="text-[13px] font-medium text-ink truncate">{item.sector}</span>
                  <span className="tnum text-[13px] font-bold text-muted shrink-0">
                    {item.percentage.toFixed(0)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default AllocationCard