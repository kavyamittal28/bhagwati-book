import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const SORT_OPTIONS = [
  { id: 'default', label: 'Default Order' },
  { id: 'price_asc', label: 'Price: Low → High' },
  { id: 'price_desc', label: 'Price: High → Low' },
  { id: 'name_asc', label: 'Name: A → Z' },
]

function ProductCard({ p }) {
  const thumbnail = p.media?.[0]?.url
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const defaultType = p.order_type === 'cases' ? 'cases' : 'pieces'
  const hasDiscount = p.market_price && Number(p.market_price) > Number(p.price)
  const discountPct = hasDiscount ? Math.round((1 - p.price / p.market_price) * 100) : 0

  function handleAddToCart(e) {
    e.preventDefault()
    e.stopPropagation()
    addToCart(p, defaultType, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col relative" id={`product-${p.id}`}>
      {/* Discount badge */}
      {hasDiscount && (
        <div className="absolute top-3 left-3 z-10 bg-green-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg discount-badge">
          {discountPct}% OFF
        </div>
      )}

      {/* Clickable area */}
      <Link to={`/products/${p.id}`} className="block">
        <div className="h-52 overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center relative">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={p.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-gray-300">
              <svg className="w-14 h-14 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              <span className="text-xs">No Image</span>
            </div>
          )}
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
            <span className="text-white text-xs font-bold bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/30">
              View Details
            </span>
          </div>
        </div>
        <div className="p-4 pb-2">
          <div className="flex flex-wrap gap-1 mb-2">
            {p.brand && (
              <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md font-semibold uppercase tracking-wider">
                {p.brand}
              </span>
            )}
            {p.category && (
              <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md font-semibold">
                {p.category}
              </span>
            )}
            {p.bestseller && (
              <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-md font-semibold">BESTSELLER</span>
            )}
            {p.order_type === 'cases' && (
              <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-md font-semibold">CASE ONLY</span>
            )}
            {p.order_type === 'both' && (
              <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-md font-semibold">PIECE & CASE</span>
            )}
          </div>
          <h3 className="text-gray-900 font-semibold text-sm mb-3 font-serif leading-snug line-clamp-2 min-h-[2.5rem]">{p.name}</h3>
          <div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-gray-900 font-bold text-xl price-highlight">₹{Number(p.price).toLocaleString('en-IN')}</span>
              <span className="text-[10px] text-gray-400 font-medium">/piece</span>
              {hasDiscount && (
                <span className="text-sm text-gray-400 line-through">₹{Number(p.market_price).toLocaleString('en-IN')}</span>
              )}
            </div>
            {p.order_type !== 'pieces' && p.case_to_piece_qty && (
              <p className="text-[10px] text-indigo-500 font-medium mt-1">
                Case of {p.case_to_piece_qty} pcs — ₹{(p.price * p.case_to_piece_qty).toLocaleString('en-IN')}/case
              </p>
            )}
          </div>
        </div>
      </Link>

      {/* Add to Cart */}
      <div className="px-4 pb-4 pt-2 flex items-center gap-2 mt-auto">
        <button
          onClick={handleAddToCart}
          className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 rounded-xl transition-all duration-200 ${
            added
              ? 'bg-green-100 text-green-700 border border-green-200'
              : 'bg-indigo-800 hover:bg-indigo-900 text-white shadow-sm hover:shadow-md hover:shadow-indigo-200'
          }`}
        >
          {added ? '✓ Added' : defaultType === 'cases' ? '+ Add Case' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  const [searchParams] = useSearchParams()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState('')

  const [brands, setBrands] = useState([{ id: 'all', label: 'All Brands' }])
  const [categories, setCategories] = useState([])

  const [search, setSearch] = useState('')
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'all')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || null)
  const [sortBy, setSortBy] = useState('default')
  const [sortOpen, setSortOpen] = useState(false)

  useEffect(() => {
    async function fetchAll() {
      try {
        const [productsRes, categoriesRes, brandsRes] = await Promise.all([
          fetch('/api/get-products'),
          fetch('/api/categories'),
          fetch('/api/brands'),
        ])
        if (!productsRes.ok) throw new Error('Failed to load products')
        const [productsData, categoriesData, brandsData] = await Promise.all([
          productsRes.json(),
          categoriesRes.json(),
          brandsRes.json(),
        ])
        setProducts(productsData)
        setBrands([
          { id: 'all', label: 'All Brands' },
          ...brandsData.map(b => ({ id: b.name, label: b.name })),
        ])
        setCategories(categoriesData.map(c => c.name))
      } catch (err) {
        setFetchError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchAll()
  }, [])

  const filtered = products.filter(p => {
    const brandOk = selectedBrand === 'all' || p.brand === selectedBrand
    const catOk = !selectedCategory || p.category === selectedCategory
    const searchOk = !search.trim() || p.name.toLowerCase().includes(search.toLowerCase())
    return brandOk && catOk && searchOk
  })

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price
    if (sortBy === 'price_desc') return b.price - a.price
    if (sortBy === 'name_asc') return a.name.localeCompare(b.name)
    return 0
  })

  function resetFilters() {
    setSearch('')
    setSelectedBrand('all')
    setSelectedCategory(null)
    setSortBy('default')
  }

  return (
    <div className="min-h-screen bg-[#fdfbf7]">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-900 py-8 sm:py-10 relative overflow-hidden">
        <div className="absolute inset-0 paper-texture opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
          <div>
            <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest mb-1">Browse & Compare</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white font-serif">Product Catalog</h1>
            <p className="text-indigo-200 text-sm mt-1">Check prices, compare editions, and order directly.</p>
          </div>
          <div className="relative w-full sm:w-80">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="text"
              placeholder="Search by book name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full border border-white/20 rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white/10 backdrop-blur-sm"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-300 hover:text-white text-xs font-bold"
              >✕</button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <div className="relative">
              <button
                onClick={() => setSortOpen(v => !v)}
                className="flex items-center gap-1.5 bg-white border border-gray-200 text-gray-700 text-sm px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors shadow-sm font-medium"
                aria-expanded={sortOpen}
                id="sort-btn"
              >
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" /></svg>
                {SORT_OPTIONS.find(s => s.id === sortBy)?.label || 'Sort'}
              </button>
              {sortOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-20 py-1 min-w-[200px] animate-scale-in">
                  {SORT_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => { setSortBy(opt.id); setSortOpen(false) }}
                      className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        sortBy === opt.id ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {(selectedBrand !== 'all' || selectedCategory) && (
              <button onClick={resetFilters} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 ml-2 bg-indigo-50 px-3 py-1.5 rounded-full transition-colors">
                Clear Filters ✕
              </button>
            )}

            <span className="text-gray-400 text-xs ml-auto font-medium">
              {loading ? 'Loading...' : `${sorted.length} product${sorted.length !== 1 ? 's' : ''}`}
            </span>
          </div>

          {/* Brand pills */}
          {brands.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Filter by brand">
              {brands.map(brand => {
                const isActive = selectedBrand === brand.id
                return (
                  <button
                    key={brand.id}
                    onClick={() => setSelectedBrand(isActive && brand.id !== 'all' ? 'all' : brand.id)}
                    className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                      isActive
                        ? 'bg-indigo-800 text-white border-indigo-800 shadow-md shadow-indigo-200'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-sm'
                    }`}
                    aria-pressed={isActive}
                  >
                    {brand.label}{isActive && brand.id !== 'all' ? ' ×' : ''}
                  </button>
                )
              })}
            </div>
          )}

          {/* Category pills */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by category">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                  !selectedCategory
                    ? 'bg-gray-900 text-white border-gray-900 shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-sm'
                }`}
                aria-pressed={!selectedCategory}
              >
                All Categories
              </button>
              {categories.map(cat => {
                const isActive = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(isActive ? null : cat)}
                    className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                      isActive
                        ? 'bg-gray-900 text-white border-gray-900 shadow-md'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-sm'
                    }`}
                    aria-pressed={isActive}
                  >
                    {cat}{isActive ? ' ×' : ''}
                  </button>
                )
              })}
            </div>
          )}

          {/* Loading skeleton */}
          {loading && (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-10">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
                  <div className="h-52 bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-5 bg-gray-200 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Fetch error */}
          {fetchError && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-6">
              {fetchError}
            </div>
          )}

          {/* Empty state */}
          {!loading && !fetchError && sorted.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
              <svg className="w-16 h-16 text-gray-200 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              <h3 className="text-gray-900 font-bold text-xl mb-2 font-serif">No books found</h3>
              <p className="text-gray-500 text-sm mb-6">
                {products.length === 0
                  ? 'No products have been added yet.'
                  : 'Try adjusting your filters or search term.'}
              </p>
              {products.length > 0 && (
                <button
                  onClick={resetFilters}
                  className="bg-indigo-800 hover:bg-indigo-900 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm shadow-md"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          )}

          {/* Product Grid */}
          {!loading && sorted.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-12">
              {sorted.map(p => <ProductCard key={p.id} p={p} />)}
            </div>
          )}

          {/* Bulk CTA */}
          <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 paper-texture opacity-10" />
            <div className="relative">
              <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl shadow-xl shadow-amber-500/25">📦</div>
              <h3 className="text-white font-bold text-xl sm:text-2xl mb-3 font-serif">Need Bulk Pricing?</h3>
              <p className="text-indigo-200 text-sm sm:text-base mb-8 max-w-lg mx-auto leading-relaxed">
                Special rates for schools, libraries, and institutional orders. Get a custom quote from our team.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-xl shadow-amber-500/20 hover:scale-105"
                id="send-bulk-inquiry-btn"
              >
                Get Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {sortOpen && <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />}
    </div>
  )
}
