import { createRootRoute, Outlet } from '@tanstack/react-router'
import { Ticker, Sidebar, Topbar, Footer } from '../components/layout'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <div className="min-h-screen bg-paper grain-texture">
      <Ticker />
      <div className="grid grid-cols-[220px_1fr] min-h-screen">
        <Sidebar />
        <div className="flex flex-col overflow-hidden">
          <Topbar />
          <main className="p-10 overflow-y-auto flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  )
}
