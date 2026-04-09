import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTokenRefresh } from '../hooks/useTokenRefresh'

const NAV_ITEMS = [
  { icon: '⊞', label: 'Dashboard', href: '/admin/dashboard' },
  { icon: '📖', label: 'Products', href: '/admin/catalog' },
  { icon: '🚚', label: 'Orders', href: '/admin/orders' },
  { icon: '✉️', label: 'Inquiries', href: '/admin/inquiries' },
  { icon: '⚙️', label: 'Settings', href: '/admin/settings' },
]

export default function AdminLayout({ children, title, headerTitle, headerSubtitle, headerRight, activeHref }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  useTokenRefresh()

  const displayTitle = headerTitle || title || ''
  const currentPath = activeHref || window.location.pathname

  function handleLogout() {
    localStorage.removeItem('adminToken')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Sidebar - Desktop/Tablet */}
      <aside className="hidden md:flex flex-col w-56 lg:w-64 bg-white border-r border-gray-200 sticky top-0 h-screen flex-shrink-0">
        <div className="p-4 lg:p-6 border-b border-gray-100">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="Bhagwati Book Centre" className="h-8 w-auto" />
            <span className="text-gray-900 font-bold text-sm truncate font-serif">Admin Portal</span>
          </Link>
        </div>
        <nav className="flex-1 p-3 lg:p-4 flex flex-col gap-1">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.label}
              to={item.href}
              className={`flex items-center gap-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl text-sm font-medium transition-colors ${
                currentPath === item.href
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="text-lg opacity-70">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 lg:p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 lg:px-4 py-2.5 lg:py-3 w-full rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <span className="text-lg opacity-70">⏻</span>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-xl flex flex-col">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                <img src="/logo.png" alt="Bhagwati Book Centre" className="h-8 w-auto" />
                <span className="text-gray-900 font-bold text-sm font-serif">Admin</span>
              </Link>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
              {NAV_ITEMS.map(item => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    currentPath === item.href
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span className="text-lg opacity-70">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="p-3 border-t border-gray-100">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
              >
                <span className="text-lg opacity-70">⏻</span>
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 sm:h-16 bg-white border-b border-gray-200 flex items-center justify-between px-3 sm:px-6 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(v => !v)}
              className="md:hidden p-2 -ml-1 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              aria-label="Open menu"
            >
              ☰
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-gray-900 truncate font-serif">{displayTitle}</h1>
              {headerSubtitle && <p className="text-gray-400 text-[10px] sm:text-xs truncate hidden sm:block">{headerSubtitle}</p>}
            </div>
          </div>
          {headerRight && <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 ml-2">{headerRight}</div>}
        </header>

        {/* Page content */}
        <main className="flex-1 px-3 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
