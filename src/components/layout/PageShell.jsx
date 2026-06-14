import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

export default function PageShell() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="ml-sidebar flex-1 flex flex-col min-h-screen">
        {/* Header with page title slot + TopBar */}
        <header className="flex items-center justify-between px-8 pt-6 pb-2">
          <div /> {/* Page title injected by individual pages */}
          <TopBar />
        </header>
        {/* Content area */}
        <div className="flex-1 min-h-0 px-8 pb-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
