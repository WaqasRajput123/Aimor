import { motion } from 'framer-motion'
import { useContext } from 'react'
import { FiShoppingBag, FiStar } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { calcDiscount, formatPrice } from '../utils/formatPrice'

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useContext(CartContext)

  const discount = calcDiscount(product.price, product.discountPrice)
  const displayPrice = product.discountPrice || product.price

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1, product.sizes?.[0], product.colors?.[0])
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group bg-secondary"
    >
      <Link to={`/products/${product._id}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[3/4] bg-zinc-900">
          <img
            src={(typeof product.images?.[0] === 'object' ? product.images[0]?.url : product.images?.[0]) || 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80'}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="bg-gold text-primary text-[10px] font-bold tracking-widest uppercase px-2 py-1">
                New
              </span>
            )}
            {discount > 0 && (
              <span className="bg-off-white text-primary text-[10px] font-bold tracking-widest uppercase px-2 py-1">
                -{discount}%
              </span>
            )}
            {product.stock < 5 && product.stock > 0 && (
              <span className="bg-red-900/80 text-red-300 text-[10px] font-bold tracking-widest uppercase px-2 py-1">
                Low Stock
              </span>
            )}
          </div>

          {/* Quick add */}
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute bottom-3 left-3 right-3 bg-primary/90 backdrop-blur-sm text-off-white text-xs tracking-widest uppercase py-3 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={handleQuickAdd}
          >
            <FiShoppingBag size={14} />
            Quick Add
          </motion.button>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-[10px] tracking-widest uppercase text-zinc-500 mb-1">
            {typeof product.category === 'object' ? product.category?.name : product.category}
          </p>
          <h3 className="font-body text-sm font-medium text-off-white mb-2 truncate">
            {product.name}
          </h3>

          {/* Rating */}
          {product.rating > 0 && (
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    size={10}
                    className={i < Math.floor(product.rating) ? 'text-gold fill-current' : 'text-zinc-600'}
                    style={{ fill: i < Math.floor(product.rating) ? '#c9a84c' : 'none' }}
                  />
                ))}
              </div>
              <span className="text-[10px] text-zinc-500">({product.numReviews})</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="font-body text-sm font-semibold text-off-white">
              {formatPrice(displayPrice)}
            </span>
            {product.discountPrice && (
              <span className="font-body text-xs text-zinc-500 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProductCard
