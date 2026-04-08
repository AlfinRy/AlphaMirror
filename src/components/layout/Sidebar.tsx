import { Link, useLocation } from '@tanstack/react-router'

export function Sidebar() {
  const location = useLocation()

  const navItems = [
    { section: 'Monitor', items: [
      { to: '/overview', label: 'Overview' },
      { to: '/signals', label: 'Live Signals' },
      { to: '/wallets', label: 'Smart Wallets' },
    ]},
    { section: 'Execution', items: [
      { to: '/execution', label: 'Execution Log' },
      { to: '/routes', label: 'Uniswap Routes' },
    ]},
    { section: 'Config', items: [
      { to: '/settings', label: 'Settings' },
    ]},
  ]

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  return (
    <aside className="row-span-2 border-r border-line-strong py-10 sticky top-0 h-screen flex flex-col bg-warm">
      {/* Brand */}
      <div className="px-7 pb-9 border-b border-line mb-2">
        <div className="font-mono text-[11px] tracking-widest text-muted">
          AlphaMirror / v0.1
        </div>
        <h1 className="font-serif text-[22px] italic leading-tight text-ink mt-1.5">
          AlphaMirror<br />Copy-Trade
        </h1>
        <div className="text-[11px] text-muted mt-1 tracking-wide">
          Skills Arena · Build X Hackathon
        </div>
      </div>

      {/* Navigation */}
      <nav className="py-5 flex-1">
        {navItems.map((section) => (
          <div key={section.section}>
            <div className="font-mono text-[9px] tracking-widest text-muted uppercase px-7 mb-2 mt-5">
              {section.section}
            </div>
            {section.items.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2.5 px-7 py-2 text-sm transition-colors border-l-2 ${
                  isActive(item.to)
                    ? 'border-accent text-accent bg-accent-pale font-medium'
                    : 'border-transparent text-ink hover:bg-ink/5'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full bg-current ${isActive(item.to) ? 'opacity-100' : 'opacity-50'}`} />
                {item.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      {/* Status Pill */}
      <div className="mx-7 p-2.5 border border-line-strong rounded-sm bg-paper">
        <div className="font-mono text-[9px] tracking-widest text-muted uppercase mb-1">
          Agent Status
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
          Running · X Layer
        </div>
      </div>
    </aside>
  )
}
