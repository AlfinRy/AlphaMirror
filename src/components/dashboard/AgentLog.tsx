import { useLogs } from '../../lib/api'
import { getLogColorClass } from '../../lib/utils'
import { Skeleton } from '../ui/Skeleton'
import { useEffect, useRef } from 'react'

export function AgentLog() {
  const { data: logs, isLoading } = useLogs()
  const logEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new logs arrive
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [logs])

  if (isLoading) {
    return (
      <div className="border border-line-strong rounded-sm overflow-hidden mb-9">
        <div className="px-5 py-3 bg-warm border-b border-line-strong flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-widest text-muted uppercase">
            stdout · AlphaMirror agent
          </span>
        </div>
        <div className="bg-ink p-5 font-mono text-[11px] leading-relaxed text-paper/70 h-[220px] overflow-y-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="mb-1">
              <Skeleton variant="text" className="w-64 h-4 bg-ink/30" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
      <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
        <h2 className="font-serif text-lg italic text-ink">Agent log</h2>
        <span className="font-mono text-[10px] text-muted tracking-wider">Live output</span>
      </div>

      <div className="border border-line-strong rounded-sm overflow-hidden">
        {/* Log Header */}
        <div className="px-5 py-3 bg-warm border-b border-line-strong flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-widest text-muted uppercase">
            stdout · AlphaMirror agent
          </span>
          <span className="font-mono text-[9px] text-muted tracking-wider">RUNNING</span>
        </div>

        {/* Log Body */}
        <div className="bg-ink p-5 font-mono text-[11px] leading-relaxed text-paper/70 h-[220px] overflow-y-auto">
          {logs?.map((log, index) => (
            <div key={index} className="block mb-0.5">
              <span className="text-paper/30 mr-2.5">{log.timestamp}</span>
              <span className={getLogColorClass(log.type)}>{log.message}</span>
            </div>
          ))}
          <div ref={logEndRef} />
        </div>
      </div>
    </div>
  )
}
