import { motion } from 'framer-motion'
import { useContext, useEffect, useState } from 'react'
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingBag, FiStar } from 'react-icons/fi'
import { Link, useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import { CartContext } from '../context/CartContext'
import { MOCK_PRODUCTS } from '../context/ProductContext'
import { productService } from '../services/productService'
import { calcDiscount, formatPrice } from '../utils/formatPrice'

const ProductDetails = () => {
  const { id } = useParams()
  const { addToCart } = useContext(CartContext)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [qty, setQty] = useState(1)
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)

  useEffect(() => {
    loadProduct()
  }, [id])

  useEffect(() => {
    if (product) {
      document.title = `${product.name} — AIMOR`
      setSelectedSize(product.sizes?.[0] || null)
      setSelectedColor(product.colors?.[0] || null)
    }
  }, [product])

  const loadProduct = async () => {
    setLoading(true)
    try {
      const data = await productService.getById(id)
      const p = data.data || (data.product || data)
      // Normalize rating and ratings
      p.rating = p.rating || p.ratings || 0
      setProduct(p)
    } catch (_) {
      setProduct(MOCK_PRODUCTS.find((p) => p._id === id) || MOCK_PRODUCTS[0])
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes?.length > 0) {
      return
    }
    addToCart(product, qty, selectedSize, selectedColor)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center pt-20">
        <Loading size="lg" />
      </div>
    )
  }

  if (!product) return null

  const discount = calcDiscount(product.price, product.discountPrice)
  const displayPrice = product.discountPrice || product.price

  return (
    <div className="min-h-screen bg-primary pt-20">
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 mb-8 text-xs text-zinc-500">
          <Link to="/" className="hover:text-zinc-300 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-zinc-300 transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-zinc-300">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image gallery */}
          <div className="space-y-4">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="aspect-square bg-zinc-900 overflow-hidden"
            >
              <img
                src={(typeof product.images?.[selectedImage] === 'object' ? product.images[selectedImage]?.url : product.images?.[selectedImage]) || (typeof product.images?.[0] === 'object' ? product.images[0]?.url : product.images?.[0]) || 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=80'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {product.images?.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? 'border-gold' : 'border-zinc-700 hover:border-zinc-500'
                    }`}
                  >
                    <img src={typeof img === 'object' ? img?.url : img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-2">
              {typeof product.category === 'object' ? product.category?.name : product.category}
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-off-white mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            {product.rating > 0 && (
              <div className="flex items-center gap-3 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? 'text-gold' : 'text-zinc-600'}
                      style={{ fill: i < Math.floor(product.rating) ? '#c9a84c' : 'none' }}
                    />
                  ))}
                </div>
                <span className="text-xs text-zinc-400">
                  {product.rating} ({product.numReviews} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-zinc-800">
              <span className="font-display text-3xl font-bold text-off-white">
                {formatPrice(displayPrice)}
              </span>
              {product.discountPrice && (
                <>
                  <span className="text-zinc-500 line-through text-lg">
                    {formatPrice(product.price)}
                  </span>
                  <span className="bg-gold text-primary text-xs font-bold px-2 py-1">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="mb-6">
                <p className="label-field mb-3">
                  Color — <span className="text-off-white capitalize">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-xs tracking-widest uppercase border transition-colors ${
                        selectedColor === color
                          ? 'border-gold text-gold'
                          : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="mb-6">
                <p className="label-field mb-3">
                  Size — <span className="text-off-white">{selectedSize}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 text-xs tracking-widest uppercase border transition-colors ${
                        selectedSize === size
                          ? 'border-gold bg-gold text-primary font-bold'
                          : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <p className="label-field mb-3">Quantity</p>
              <div className="flex items-center border border-zinc-700 w-fit">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 text-zinc-400 hover:text-off-white transition-colors"
                >
                  <FiMinus size={14} />
                </button>
                <span className="px-6 text-sm font-mono text-off-white border-x border-zinc-700">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                  className="px-4 py-3 text-zinc-400 hover:text-off-white transition-colors"
                >
                  <FiPlus size={14} />
                </button>
              </div>
              {product.stock <= 10 && product.stock > 0 && (
                <p className="text-[10px] text-red-400 tracking-widest uppercase mt-2">
                  Only {product.stock} left
                </p>
              )}
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-primary w-full flex items-center justify-center gap-3 py-4 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <FiShoppingBag size={16} />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>

            {/* Description */}
            <div className="mt-10 pt-8 border-t border-zinc-800">
              <h2 className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-4">Description</h2>
              <p className="text-zinc-400 text-sm leading-relaxed">{product.description}</p>
            </div>

            {/* Delivery info */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { title: 'Free Delivery', sub: 'On orders above PKR 5,000' },
                { title: 'Easy Returns', sub: '7-day hassle-free returns' },
              ].map(({ title, sub }) => (
                <div key={title} className="border border-zinc-800 p-4">
                  <p className="text-xs font-semibold text-off-white tracking-wider">{title}</p>
                  <p className="text-[10px] text-zinc-500 mt-1">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews section */}
        <div className="mt-20 border-t border-zinc-800 pt-16">
          <h2 className="section-title mb-8">Reviews</h2>
          {product.reviews?.length > 0 ? (
            <div className="space-y-6">
              {product.reviews.map((review, i) => (
                <div key={i} className="border-b border-zinc-800 pb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-zinc-800 flex items-center justify-center text-xs font-bold text-off-white">
                      {review.name?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-off-white">{review.name}</p>
                      <div className="flex mt-0.5">
                        {[...Array(5)].map((_, j) => (
                          <FiStar key={j} size={10} className={j < review.rating ? 'text-gold' : 'text-zinc-600'} style={{ fill: j < review.rating ? '#c9a84c' : 'none' }} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-zinc-400">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-zinc-500 text-sm">No reviews yet. Be the first.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
