import { motion } from 'framer-motion'
import { useContext } from 'react'
import { FiArrowRight, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { formatPrice } from '../utils/formatPrice'

const Cart = () => {
  const { items, cartTotal, cartSubtotal, removeFromCart, updateQuantity, clearCart } =
    useContext(CartContext)

  const savings = cartSubtotal - cartTotal
  const shipping = cartTotal >= 5000 ? 0 : 250

  return (
    <div className="min-h-screen bg-primary pt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-10">
          <p className="section-subtitle">Your Bag</p>
          <h1 className="section-title">Shopping Cart</h1>
        </div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <p className="text-6xl mb-6">🛍</p>
            <p className="text-zinc-400 text-lg mb-2">Your cart is empty.</p>
            <p className="text-zinc-600 text-sm mb-8">Add some premium pieces to get started.</p>
            <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
              Start Shopping <FiArrowRight size={16} />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <span className="text-xs tracking-widest uppercase text-zinc-500">
                  {items.length} item{items.length !== 1 ? 's' : ''}
                </span>
                <button
                  onClick={clearCart}
                  className="text-xs tracking-widest uppercase text-zinc-500 hover:text-red-400 transition-colors"
                >
                  Clear All
                </button>
              </div>

              {items.map((item, i) => (
                <motion.div
                  key={`${item.product._id}-${item.size}-${item.color}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-4 bg-secondary p-4"
                >
                  {/* Image */}
                  <Link
                    to={`/products/${item.product._id}`}
                    className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 overflow-hidden bg-zinc-900"
                  >
                    <img
                      src={(typeof item.product.images?.[0] === 'object' ? item.product.images[0]?.url : item.product.images?.[0]) || 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80'}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[10px] tracking-widest uppercase text-zinc-500">
                          {typeof item.product.category === 'object' ? item.product.category?.name : item.product.category}
                        </p>
                        <h3 className="font-body text-sm font-medium text-off-white mt-1 truncate">
                          {item.product.name}
                        </h3>
                        <div className="flex items-center gap-3 mt-1">
                          {item.size && (
                            <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                              Size: {item.size}
                            </span>
                          )}
                          {item.color && (
                            <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                              {item.color}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product._id, item.size, item.color)}
                        className="text-zinc-600 hover:text-red-400 transition-colors ml-2 flex-shrink-0"
                        aria-label="Remove item"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Qty */}
                      <div className="flex items-center border border-zinc-700">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product._id,
                              item.size,
                              item.color,
                              item.quantity - 1
                            )
                          }
                          className="px-3 py-2 text-zinc-400 hover:text-off-white"
                        >
                          <FiMinus size={12} />
                        </button>
                        <span className="px-4 text-xs font-mono text-off-white border-x border-zinc-700">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product._id,
                              item.size,
                              item.color,
                              item.quantity + 1
                            )
                          }
                          className="px-3 py-2 text-zinc-400 hover:text-off-white"
                        >
                          <FiPlus size={12} />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-sm font-semibold text-off-white">
                          {formatPrice((item.product.discountPrice || item.product.price) * item.quantity)}
                        </p>
                        {item.product.discountPrice && (
                          <p className="text-[10px] text-zinc-500 line-through">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-secondary p-6 sticky top-24">
                <h2 className="text-xs tracking-[0.3em] uppercase text-zinc-400 mb-6 pb-4 border-b border-zinc-700">
                  Order Summary
                </h2>
                <div className="space-y-3 text-sm mb-6">
                  <div className="flex justify-between text-zinc-400">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>You save</span>
                      <span>-{formatPrice(savings)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-400">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                  {cartTotal < 5000 && (
                    <p className="text-[10px] text-zinc-500">
                      Add {formatPrice(5000 - cartTotal)} more for free shipping
                    </p>
                  )}
                </div>
                <div className="flex justify-between font-semibold text-off-white border-t border-zinc-700 pt-4 mb-6">
                  <span>Total</span>
                  <span>{formatPrice(cartTotal + shipping)}</span>
                </div>
                <Link
                  to="/checkout"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  Checkout <FiArrowRight size={16} />
                </Link>
                <Link
                  to="/shop"
                  className="block text-center text-xs tracking-widest uppercase text-zinc-500 hover:text-zinc-300 mt-4 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
