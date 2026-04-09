import { useState } from 'react'
import { Link } from 'react-router-dom'

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Catalog' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [subError, setSubError] = useState('')

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubError('Please enter a valid email.')
      return
    }
    setSubscribed(true)
    setSubError('')
  }

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-10 border-b border-gray-800">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5 w-fit group">
              <img src="/logo.png" alt="Bhagwati Book Centre" className="h-10 w-auto brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity" />
              <div>
                <span className="text-white font-bold text-base font-serif block">Bhagwati Book Centre</span>
                <span className="text-amber-500 text-[10px] font-bold uppercase tracking-widest">Since 1994</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              India's trusted destination for quality books. Serving readers, schools, and libraries for over 30 years.
            </p>
            <address className="not-italic flex flex-col gap-2.5 text-gray-400 text-sm">
              <div className="flex items-start gap-2.5">
                <span className="text-amber-500 text-sm mt-0.5" aria-hidden="true">📍</span>
                <span>Court Road, Arya Smaj Chowk,<br />Bathinda, India 151001</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-amber-500 text-sm" aria-hidden="true">📞</span>
                <a href="tel:+917589453438" className="hover:text-amber-400 transition-colors">+91 75894 53438</a>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-amber-500 text-sm" aria-hidden="true">✉️</span>
                <a href="mailto:bhagwatibookcenter@gmail.com" className="hover:text-amber-400 transition-colors">bhagwatibookcenter@gmail.com</a>
              </div>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">Quick Links</h3>
            <ul className="flex flex-col gap-3 list-none">
              {QUICK_LINKS.map((l, i) => (
                <li key={`${l.to}-${i}`}>
                  <Link to={l.to} className="text-gray-400 text-sm hover:text-amber-400 transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gray-600" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">Connect</h3>
            <ul className="flex flex-col gap-3 list-none">
              <li>
                <a
                  href="https://www.instagram.com/bhagwati_book_centre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 text-sm hover:text-amber-400 transition-colors flex items-center gap-2.5"
                >
                  <span className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center text-base hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 transition-all">📸</span>
                  Instagram
                </a>
              </li>
              {[
                { label: 'Our Story', to: '/about' },
                { label: 'Quality Assurance', to: '/about' },
                { label: 'Admin Portal', to: '/admin/login' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-gray-400 text-sm hover:text-amber-400 transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gray-600" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold text-sm mb-2 uppercase tracking-wider">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">Get notified about new collections and offers.</p>
            {subscribed ? (
              <div className="bg-green-900/30 border border-green-800/50 text-green-400 text-xs rounded-xl px-4 py-3 flex items-center gap-2">
                ✅ You're subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} id="newsletter-form" noValidate>
                <div className="flex gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">Your email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setSubError('') }}
                    placeholder="Your email"
                    className={`flex-1 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-gray-800 ${subError ? 'border-red-500' : 'border-gray-700'}`}
                    aria-invalid={!!subError}
                    aria-describedby={subError ? 'newsletter-error' : undefined}
                  />
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-lg shadow-amber-500/20"
                    aria-label="Subscribe to newsletter"
                  >
                    →
                  </button>
                </div>
                {subError && (
                  <p id="newsletter-error" className="text-red-400 text-xs mt-1.5" role="alert">{subError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-gray-500 text-xs">© 2026 Bhagwati Book Centre. All rights reserved.</p>
          <nav aria-label="Footer legal links">
            <ul className="flex gap-4 sm:gap-6 list-none">
              {['Terms', 'Privacy', 'Refunds'].map(l => (
                <li key={l}>
                  <a href="#" className="text-gray-500 text-xs hover:text-amber-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
