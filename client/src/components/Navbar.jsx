import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

const ANNOUNCEMENTS = [
  'Trusted by 12M+ readers across India',
  'Serving quality books since 1994',
  'Special bulk pricing for schools & libraries',
  'Direct from publishers — best prices guaranteed',
]

function AnnouncementBar() {
  const doubled = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS]
  return (
    <div className="bg-indigo-900 text-white py-1.5 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {doubled.map((text, i) => (
          <span key={i} className="flex items-center gap-2 text-[11px] tracking-wide font-medium opacity-90">
            <span className="w-1 h-1 rounded-full bg-amber-400 flex-shrink-0" />
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { totalItems } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location])

  const isActive = (to) => {
    return to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
  }

  return (
    <>
      <AnnouncementBar />
      <nav
        className={`bg-white sticky top-0 z-50 transition-all duration-200 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}
        style={{ borderBottom: '1px solid #e5e7eb' }}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg group" id="navbar-logo">
              <img src="/logo.png" alt="Bhagwati Book Centre" className="h-10 w-auto group-hover:scale-105 transition-transform" />
              <div className="flex flex-col leading-tight">
                <span className="text-gray-900 font-bold text-base font-serif">Bhagwati Book Centre</span>
                <span className="text-[10px] text-amber-600 font-semibold tracking-wider uppercase hidden sm:block">Since 1994</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-1 list-none" role="list">
              {NAV_LINKS.map((link, i) => (
                <li key={`${link.to}-${i}`}>
                  <Link
                    to={link.to}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isActive(link.to)
                        ? 'text-indigo-800 font-bold'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                    aria-current={isActive(link.to) ? 'page' : undefined}
                  >
                    {link.label}
                    {isActive(link.to) && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-amber-600 rounded-full" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                to="/cart"
                className="relative p-2.5 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label={`Cart${totalItems > 0 ? ` — ${totalItems} item${totalItems !== 1 ? 's' : ''}` : ''}`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-amber-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 animate-scale-in">
                    {totalItems}
                  </span>
                )}
              </Link>

              <Link
                to="/contact"
                className="bg-indigo-800 hover:bg-indigo-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 hover:shadow-lg hover:shadow-indigo-200"
                id="navbar-inquiry-btn"
              >
                Bulk Order Inquiry
              </Link>
            </div>

            {/* Mobile cart + Hamburger */}
            <div className="flex items-center gap-1 md:hidden">
              <Link
                to="/cart"
                className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
                aria-label="Cart"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 bg-amber-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1">
                    {totalItems}
                  </span>
                )}
              </Link>

              <button
                id="hamburger-btn"
                onClick={() => setMobileOpen(v => !v)}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <span className="text-xl leading-none" aria-hidden="true">{mobileOpen ? '✕' : '☰'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden border-t border-gray-100 bg-white overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}
          aria-hidden={!mobileOpen}
        >
          <ul className="px-4 py-3 flex flex-col gap-1 list-none" role="list">
            {NAV_LINKS.map((link, i) => (
              <li key={`${link.to}-${i}`}>
                <Link
                  to={link.to}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? 'bg-indigo-50 text-indigo-800 font-bold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  aria-current={isActive(link.to) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                to="/contact"
                className="flex items-center justify-center bg-indigo-800 hover:bg-indigo-900 text-white font-semibold text-sm px-4 py-3 rounded-xl transition-colors"
              >
                Bulk Order Inquiry
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  )
}
