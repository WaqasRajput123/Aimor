import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FiFilter, FiSearch, FiX } from 'react-icons/fi'
import { useSearchParams } from 'react-router-dom'
import Loading from '../components/Loading'
import ProductCard from '../components/ProductCard'
import { MOCK_PRODUCTS } from '../context/ProductContext'
import { productService } from '../services/productService'

const CATEGORIES = ['All', 'Hoodies', 'Oversized T-Shirts', 'Sweatshirts', 'Tracksuits']

const SORT_OPTIONS = [
  { value: 'newest', label: 'Latest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

const PRICE_RANGES = [
  { label: 'All', min: 0, max: Infinity },
  { label: 'Under PKR 5,000', min: 0, max: 5000 },
  { label: 'PKR 5,000 – 10,000', min: 5000, max: 10000 },
  { label: 'PKR 10,000+', min: 10000, max: Infinity },
]

const ITEMS_PER_PAGE = 9

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const category = searchParams.get('category') || 'All'
  const search = searchParams.get('search') || ''
  const sort = searchParams.get('sort') || 'newest'
  const page = parseInt(searchParams.get('page') || '1', 10)
  const priceRange = parseInt(searchParams.get('price') || '0', 10)

  useEffect(() => {
    document.title = 'Shop — AIMOR'
    loadProducts()
  }, [category, search, sort, page, priceRange])

  const loadProducts = async () => {
    setLoading(true)
    try {
      const params = {
        page,
        limit: ITEMS_PER_PAGE,
        sort,
        ...(category !== 'All' && { category }),
        ...(search && { search }),
      }
      const data = await productService.getAll(params)
      const productsList = data.data || (data.products || data)
      setProducts(productsList)
      setTotal(data.totalCount || data.total || productsList.length)
    } catch (_) {
      // Use mock data
      let filtered = [...MOCK_PRODUCTS]
      if (category !== 'All') filtered = filtered.filter((p) => p.category === category)
      if (search) filtered = filtered.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
      const { min, max } = PRICE_RANGES[priceRange] || PRICE_RANGES[0]
      filtered = filtered.filter((p) => {
        const price = p.discountPrice || p.price
        return price >= min && price <= max
      })
      if (sort === 'price-asc') filtered.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price))
      if (sort === 'price-desc') filtered.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price))
      if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating)
      setTotal(filtered.length)
      const start = (page - 1) * ITEMS_PER_PAGE
      setProducts(filtered.slice(start, start + ITEMS_PER_PAGE))
    } finally {
      setLoading(false)
    }
  }

  const updateParam = (key, value) => {
    const params = Object.fromEntries(searchParams.entries())
    if (value === '' || value === 'All' || value === '0') {
      delete params[key]
    } else {
      params[key] = value
    }
    if (key !== 'page') delete params.page
    setSearchParams(params)
  }

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE)

  const FilterPanel = () => (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-4">Category</h3>
        <ul className="space-y-2">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => updateParam('category', cat)}
                className={`text-sm w-full text-left py-1 transition-colors ${
                  category === cat ? 'text-gold' : 'text-zinc-400 hover:text-off-white'
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-4">Price</h3>
        <ul className="space-y-2">
          {PRICE_RANGES.map(({ label }, i) => (
            <li key={label}>
              <button
                onClick={() => updateParam('price', i === 0 ? '0' : String(i))}
                className={`text-sm w-full text-left py-1 transition-colors ${
                  priceRange === i ? 'text-gold' : 'text-zinc-400 hover:text-off-white'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-primary pt-20">
      {/* Page header */}
      <div className="border-b border-zinc-800 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="section-subtitle">Browse</p>
          <h1 className="section-title">Shop All</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Controls row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
          {/* Search */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const q = e.target.q.value
              updateParam('search', q)
            }}
            className="flex-1 relative max-w-sm"
          >
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input
              name="q"
              defaultValue={search}
              placeholder="Search products..."
              className="input-field pl-9"
            />
          </form>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setFiltersOpen(true)}
            className="flex items-center gap-2 text-xs tracking-widest uppercase text-zinc-400 hover:text-off-white lg:hidden border border-zinc-700 px-4 py-3"
          >
            <FiFilter size={14} />
            Filters
          </button>

          {/* Sort */}
          <div className="flex items-center gap-3 ml-auto">
            <span className="text-xs text-zinc-500 uppercase tracking-widest hidden sm:block">Sort:</span>
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="bg-secondary border border-zinc-700 text-xs text-off-white px-3 py-3 focus:outline-none focus:border-gold uppercase tracking-wider"
            >
              {SORT_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <p className="text-xs text-zinc-500 tracking-wider whitespace-nowrap">
            {total} item{total !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Active filters */}
        {(category !== 'All' || search) && (
          <div className="flex flex-wrap gap-2 mb-6">
            {category !== 'All' && (
              <span className="flex items-center gap-1.5 bg-zinc-800 text-xs px-3 py-1.5 text-zinc-300">
                {category}
                <button onClick={() => updateParam('category', 'All')}>
                  <FiX size={12} className="hover:text-gold" />
                </button>
              </span>
            )}
            {search && (
              <span className="flex items-center gap-1.5 bg-zinc-800 text-xs px-3 py-1.5 text-zinc-300">
                "{search}"
                <button onClick={() => updateParam('search', '')}>
                  <FiX size={12} className="hover:text-gold" />
                </button>
              </span>
            )}
          </div>
        )}

        <div className="flex gap-10">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-52 flex-shrink-0">
            <FilterPanel />
          </aside>

          {/* Products */}
          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center py-20">
                <Loading size="lg" />
              </div>
            ) : products.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-zinc-600 text-4xl mb-4">∅</p>
                <p className="text-zinc-400 text-sm">No products match your filters.</p>
                <button
                  onClick={() => setSearchParams({})}
                  className="mt-4 text-xs tracking-widest uppercase text-gold hover:underline"
                >
                  Clear all filters
                </button>
              </motion.div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {products.map((product, i) => (
                    <ProductCard key={product._id} product={product} index={i} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => updateParam('page', String(i + 1))}
                        className={`w-10 h-10 text-xs font-mono transition-colors ${
                          page === i + 1
                            ? 'bg-gold text-primary font-bold'
                            : 'border border-zinc-700 text-zinc-400 hover:border-gold hover:text-gold'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-40"
            onClick={() => setFiltersOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-72 bg-secondary z-50 p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xs tracking-[0.3em] uppercase text-off-white">Filters</h2>
              <button onClick={() => setFiltersOpen(false)} className="text-zinc-400">
                <FiX size={20} />
              </button>
            </div>
            <FilterPanel />
            <button
              onClick={() => setFiltersOpen(false)}
              className="btn-primary w-full mt-10 text-center"
            >
              Apply Filters
            </button>
          </motion.aside>
        </>
      )}
    </div>
  )
}

export default Shop
