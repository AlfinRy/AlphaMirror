import { useExecutionFlow } from '../../lib/api'
import { getFlowStepClasses, getFlowNumColor } from '../../lib/utils'
import { Skeleton } from '../ui/Skeleton'

export function ExecutionFlow() {
  const { data: steps, isLoading } = useExecutionFlow()

  if (isLoading) {
    return (
      <div className="border border-line-strong rounded-sm overflow-hidden mb-9">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex-1 p-4.5 border-r border-line last:border-r-0">
              <Skeleton variant="text" className="w-8 mb-1.5 h-7" />
              <Skeleton variant="text" className="w-20 mb-1" />
              <Skeleton variant="text" className="w-28" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
        <h2 className="font-serif text-lg italic text-ink">Execution pipeline</h2>
        <span className="font-mono text-[10px] text-muted tracking-wider">Last run 2 min ago</span>
      </div>

      <div className="flex border border-line-strong rounded-sm overflow-hidden">
        {steps?.map((step, index) => (
          <div
            key={step.num}
            className={`flex-1 p-4.5 border-r border-line relative last:border-r-0 ${getFlowStepClasses(step.status)}`}
          >
            {/* Number */}
            <div className={`font-serif italic text-[28px] leading-none ${getFlowNumColor(step.status)} mb-1.5`}>
              {step.num}
            </div>

            {/* Name */}
            <div className="font-mono text-[10px] tracking-wider text-ink font-medium">
              {step.name}
            </div>

            {/* Description */}
            <div className="text-[10px] text-muted mt-0.5 leading-tight">
              {step.description}
            </div>

            {/* Arrow (except for last item) */}
            {index < (steps?.length || 0) - 1 && (
              <div
                className={`absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 bg-paper border-r border-t border-line-strong rotate-45 z-10 ${getFlowStepClasses(step.status)}`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
