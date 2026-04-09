import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

const WHY_CHOOSE = [
  {
    icon: '📚', color: 'bg-indigo-100 text-indigo-700',
    title: 'Quality Selection',
    desc: 'Every book is carefully curated to ensure the best reading experience. From classics to latest bestsellers.'
  },
  {
    icon: '🏷️', color: 'bg-amber-100 text-amber-700',
    title: 'Best Prices',
    desc: 'Direct from major publishers — we guarantee the most competitive prices on all titles.'
  },
  {
    icon: '🚚', color: 'bg-green-100 text-green-700',
    title: 'Efficient Delivery',
    desc: 'Specialized logistics network ensures safe and timely delivery for all orders nationwide.'
  },
  {
    icon: '📦', color: 'bg-purple-100 text-purple-700',
    title: 'Bulk & Case Orders',
    desc: 'Order by the piece or by the case. Special pricing for schools, libraries, and institutions.'
  },
]

const STATS = [
  { value: '30+', label: 'Years of Trust' },
  { value: '5000+', label: 'Book Titles' },
  { value: '12M+', label: 'Happy Readers' },
  { value: '500+', label: 'Publishers' },
]

export default function HomePage() {
  const [brands, setBrands] = useState([])
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetch('/api/brands').then(r => r.json()).then(d => setBrands(Array.isArray(d) ? d : [])).catch(() => {})
    fetch('/api/categories').then(r => r.json()).then(d => setCategories(Array.isArray(d) ? d : [])).catch(() => {})
  }, [])

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section
        className="relative bg-gray-900 text-white py-24 sm:py-36 px-4 overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/80 via-indigo-900/70 to-amber-900/50" />
        <div className="absolute inset-0 paper-texture opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-amber-300 text-xs font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-widest">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              Since 1994 &middot; Bathinda, Punjab
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6 font-serif">
              Your Trusted Source for
              <span className="block text-amber-400 mt-1">Quality Books</span>
            </h1>
            <p className="text-gray-200 text-base sm:text-xl max-w-xl mb-10 leading-relaxed">
              Discover India's finest collection of books at unbeatable prices. Order by piece or by the case — we serve every reader.
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Link
                to="/products"
                className="group bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 text-center inline-flex items-center gap-2"
                id="hero-shop-btn"
              >
                Browse Catalog
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-bold px-8 py-4 rounded-xl transition-all text-center"
                id="hero-order-btn"
              >
                Bulk Order Inquiry
              </Link>
            </div>
          </div>

          {/* Floating stats */}
          <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-5 py-3 text-right animate-float"
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <p className="text-amber-400 font-bold text-2xl font-serif">{s.value}</p>
                <p className="text-white/70 text-[10px] uppercase tracking-widest font-bold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile stats bar */}
      <section className="lg:hidden bg-indigo-900 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-4 gap-2">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <p className="text-amber-400 font-bold text-xl font-serif">{s.value}</p>
                <p className="text-indigo-200 text-[9px] uppercase tracking-wider font-bold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-6 sm:gap-10 flex-wrap text-sm text-gray-500">
            <span className="flex items-center gap-2 font-medium">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Verified Publishers
            </span>
            <span className="flex items-center gap-2 font-medium">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Competitive Pricing
            </span>
            <span className="flex items-center gap-2 font-medium">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Piece & Case Orders
            </span>
            <span className="flex items-center gap-2 font-medium">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Secure Payments
            </span>
          </div>
        </div>
      </section>

      {/* Publishers */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-1">Our Partners</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-serif">Trusted Publishers</h2>
            </div>
            <Link to="/products" className="text-indigo-800 hover:text-indigo-900 text-sm font-bold transition-colors flex items-center gap-1">
              Browse All
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </Link>
          </div>

          {brands.length === 0 ? (
            <div className="text-gray-400 text-sm text-center py-10">No publishers added yet.</div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 scrollbar-hide">
              {brands.map(brand => (
                <Link
                  key={brand.id}
                  to={`/products?brand=${encodeURIComponent(brand.name)}`}
                  className="group flex flex-col items-center gap-3 bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex-shrink-0 w-36"
                >
                  <div className="w-16 h-16 rounded-xl bg-gray-50 overflow-hidden flex items-center justify-center flex-shrink-0 border border-gray-100 group-hover:border-indigo-200 transition-colors">
                    {brand.image_url
                      ? <img src={brand.image_url} alt={brand.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      : <span className="text-2xl">🏢</span>
                    }
                  </div>
                  <p className="text-gray-900 font-bold text-sm text-center leading-tight font-serif group-hover:text-indigo-700 transition-colors">{brand.name}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 sm:py-16 bg-[#f8f5f0] paper-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-1">Explore</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-serif">Shop by Category</h2>
            </div>
            <Link to="/products" className="text-indigo-800 hover:text-indigo-900 text-sm font-bold transition-colors flex items-center gap-1">
              View All
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </Link>
          </div>

          {categories.length === 0 ? (
            <div className="text-gray-400 text-sm text-center py-10">No categories added yet.</div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 scrollbar-hide">
              {categories.map(cat => (
                <Link
                  key={cat.id}
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="group relative rounded-3xl overflow-hidden bg-gray-200 flex-shrink-0 w-40 h-52 sm:w-48 sm:h-60 flex items-end hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
                >
                  {cat.image_url
                    ? <img src={cat.image_url} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    : <div className="absolute inset-0 bg-gradient-to-br from-indigo-700 to-indigo-900 flex items-center justify-center text-4xl">📚</div>
                  }
                  <div className="relative w-full bg-gradient-to-t from-indigo-950 via-indigo-900/50 to-transparent px-4 py-6">
                    <p className="text-white font-bold text-base font-serif">{cat.name}</p>
                    {cat.description && <p className="text-white/70 text-xs truncate mt-1">{cat.description}</p>}
                    <span className="inline-flex items-center gap-1 text-amber-400 text-[10px] font-bold mt-2 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                      View Books
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-3">Why Us</p>
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-serif">Why Choose Bhagwati Book Centre</h2>
              <p className="text-gray-600 text-base mb-10 leading-relaxed">
                Since 1994, we've been at the forefront of the book industry. Our commitment to quality, diversity and unbeatable pricing sets us apart.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {WHY_CHOOSE.map(item => (
                  <div key={item.title} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-lg shadow-sm ${item.color}`}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-bold text-sm mb-1 font-serif">{item.title}</h3>
                      <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="rounded-3xl overflow-hidden h-64 sm:h-[28rem] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80"
                  alt="Stack of books"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 animate-float hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-lg">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-bold text-sm">Best Price Guarantee</p>
                    <p className="text-gray-400 text-xs">Direct from publishers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-24 bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-950 relative overflow-hidden">
        <div className="absolute inset-0 paper-texture opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-8 text-white text-2xl shadow-xl shadow-amber-500/25 animate-float">
            📞
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-serif">Ready to place your order?</h2>
          <p className="text-indigo-200 text-base sm:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Browse our catalog to check prices, or contact our team for bulk pricing and custom requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products"
              className="flex items-center gap-2 bg-white text-indigo-900 font-bold px-10 py-4 rounded-xl hover:bg-indigo-50 transition-all shadow-xl hover:scale-105 w-full sm:w-auto justify-center"
              id="cta-catalog-btn"
            >
              Check Prices
            </Link>
            <a
              href="tel:+917589453438"
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold px-10 py-4 rounded-xl transition-all shadow-xl shadow-amber-500/25 hover:scale-105 w-full sm:w-auto justify-center"
              id="cta-call-btn"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
