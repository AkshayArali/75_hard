import { Link, useLocation } from 'react-router-dom'

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  return (
    <div className="min-h-screen flex flex-col safe-top safe-bottom">
      <header className="sticky top-0 z-10 bg-sage-100/95 backdrop-blur border-b border-maroon-200/50">
        <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto w-full">
          <span className="font-semibold text-maroon-800 text-lg">75 Hard</span>
          <nav className="flex gap-2">
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === '/' ? 'bg-maroon-700 text-white' : 'text-maroon-700 hover:bg-maroon-100'
              }`}
            >
              Today
            </Link>
            <Link
              to="/calendar"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === '/calendar' ? 'bg-maroon-700 text-white' : 'text-maroon-700 hover:bg-maroon-100'
              }`}
            >
              Calendar
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-4 pb-8">{children}</main>
    </div>
  )
}
