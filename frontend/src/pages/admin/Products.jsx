import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { FiEdit2, FiPlus, FiSearch, FiTrash2 } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Loading from '../../components/Loading'
import { MOCK_PRODUCTS } from '../../context/ProductContext'
import { productService } from '../../services/productService'
import { formatPrice } from '../../utils/formatPrice'

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    document.title = 'Products — AIMOR Admin'
    loadProducts()
  }, [])

  const loadProducts = async () => {
    setLoading(true)
    try {
      const data = await productService.getAll({ limit: 100 })
      setProducts(data.data || (data.products || data))
    } catch (_) {
      setProducts(MOCK_PRODUCTS)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return
    setDeleting(id)
    try {
      await productService.delete(id)
      setProducts((prev) => prev.filter((p) => p._id !== id))
      toast.success('Product deleted')
    } catch (_) {
      toast.error('Failed to delete product')
    } finally {
      setDeleting(null)
    }
  }

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-1">Manage</p>
          <h1 className="font-display text-3xl font-bold text-off-white">Products</h1>
        </div>
        <Link to="/admin/products/add" className="btn-gold flex items-center gap-2">
          <FiPlus size={16} />
          Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="input-field pl-9"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loading size="lg" />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-secondary border border-zinc-800 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  {['Product', 'Category', 'Price', 'Stock', 'Actions'].map((h) => (
                    <th
                      key={h}
                      className="text-left text-[10px] tracking-widest uppercase text-zinc-500 px-6 py-4"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((product, i) => (
                  <motion.tr
                    key={product._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-zinc-900 overflow-hidden flex-shrink-0">
                          <img
                            src={(typeof product.images?.[0] === 'object' ? product.images[0]?.url : product.images?.[0]) || 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80'}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm text-off-white font-medium truncate max-w-[180px]">
                            {product.name}
                          </p>
                          {product.isNew && (
                            <span className="text-[10px] text-gold">New</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-zinc-400 uppercase tracking-wider">
                      {typeof product.category === 'object' ? product.category?.name : product.category}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-off-white">
                          {formatPrice(product.discountPrice || product.price)}
                        </p>
                        {product.discountPrice && (
                          <p className="text-[10px] text-zinc-500 line-through">
                            {formatPrice(product.price)}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs ${
                          product.stock === 0
                            ? 'text-red-400'
                            : product.stock < 10
                            ? 'text-yellow-400'
                            : 'text-green-400'
                        }`}
                      >
                        {product.stock === 0 ? 'Out of Stock' : `${product.stock} left`}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Link
                          to={`/admin/products/edit/${product._id}`}
                          className="text-zinc-400 hover:text-gold transition-colors"
                        >
                          <FiEdit2 size={15} />
                        </Link>
                        <button
                          onClick={() => handleDelete(product._id)}
                          disabled={deleting === product._id}
                          className="text-zinc-400 hover:text-red-400 transition-colors disabled:opacity-40"
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-500 text-sm">No products found.</p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}

export default AdminProducts
