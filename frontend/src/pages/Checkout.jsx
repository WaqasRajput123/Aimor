import { motion } from 'framer-motion'
import { useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { FiCheckCircle } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import useAuth from '../hooks/useAuth'
import { orderService } from '../services/orderService'
import { formatPrice } from '../utils/formatPrice'

const Checkout = () => {
  const { items, cartTotal, clearCart } = useContext(CartContext)
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [placed, setPlaced] = useState(false)
  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'COD',
  })

  const shipping = cartTotal >= 5000 ? 0 : 250

  useEffect(() => {
    document.title = 'Checkout — AIMOR'
    if (items.length === 0 && !placed) navigate('/cart')
  }, [items])

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.fullName || !form.phone || !form.address || !form.city) {
      toast.error('Please fill in all required fields')
      return
    }
    setLoading(true)
    try {
      await orderService.create({
        products: items.map((i) => ({
          product: i.product._id,
          name: i.product.name,
          price: i.product.discountPrice || i.product.price,
          quantity: i.quantity,
          size: i.size,
          color: i.color,
          image: (typeof i.product.images?.[0] === 'object' ? i.product.images[0]?.url : i.product.images?.[0]) || '',
        })),
        shippingAddress: {
          fullName: form.fullName,
          phone: form.phone,
          address: form.address,
          city: form.city,
          state: form.city, // Backend schema requires 'state'
          country: 'Pakistan', // Backend schema requires 'country'
          postalCode: form.postalCode || '00000',
        },
        paymentMethod: form.paymentMethod,
        subtotal: cartTotal,
        shippingCost: shipping,
        totalAmount: cartTotal + shipping,
      })
      clearCart()
      setPlaced(true)
      toast.success('Order placed successfully!')
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to place order'
      toast.error(errorMessage)
      console.error('Order creation error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (placed) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center pt-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <FiCheckCircle size={56} className="text-gold mx-auto mb-6" />
          <h1 className="font-display text-3xl font-bold text-off-white mb-4">Order Placed!</h1>
          <p className="text-zinc-400 text-sm mb-8">
            Your order is confirmed. You'll receive an update once it's shipped.
          </p>
          <button onClick={() => navigate('/orders')} className="btn-primary mr-4">
            View Orders
          </button>
          <button onClick={() => navigate('/shop')} className="btn-outline">
            Shop More
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary pt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-10">
          <p className="section-subtitle">Finalize</p>
          <h1 className="section-title">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
            <div className="bg-secondary p-6">
              <h2 className="text-xs tracking-[0.3em] uppercase text-zinc-400 mb-6">
                Shipping Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="label-field">Full Name *</label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="Muhammad Ali"
                  />
                </div>
                <div>
                  <label className="label-field">Phone Number *</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="03XX-XXXXXXX"
                  />
                </div>
                <div>
                  <label className="label-field">City *</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="Lahore"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="label-field">Address *</label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="Street, Block, Area"
                  />
                </div>
                <div>
                  <label className="label-field">Postal Code</label>
                  <input
                    name="postalCode"
                    value={form.postalCode}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="54000"
                  />
                </div>
              </div>
            </div>

            <div className="bg-secondary p-6">
              <h2 className="text-xs tracking-[0.3em] uppercase text-zinc-400 mb-6">
                Payment Method
              </h2>
              <div className="space-y-3">
                {[
                  { value: 'COD', label: 'Cash on Delivery', sub: 'Pay when your order arrives' },
                  { value: 'Bank Transfer', label: 'Bank Transfer', sub: 'Meezan / HBL / UBL' },
                ].map(({ value, label, sub }) => (
                  <label
                    key={value}
                    className={`flex items-center gap-4 p-4 border cursor-pointer transition-colors ${
                      form.paymentMethod === value
                        ? 'border-gold bg-gold/5'
                        : 'border-zinc-700 hover:border-zinc-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={value}
                      checked={form.paymentMethod === value}
                      onChange={handleChange}
                      className="accent-gold"
                    />
                    <div>
                      <p className="text-sm text-off-white font-medium">{label}</p>
                      <p className="text-[10px] text-zinc-500">{sub}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-4 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="bg-secondary p-6 sticky top-24">
              <h2 className="text-xs tracking-[0.3em] uppercase text-zinc-400 mb-6 pb-4 border-b border-zinc-700">
                Order Summary ({items.length})
              </h2>
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={`${item.product._id}-${item.size}-${item.color}`}
                    className="flex gap-3"
                  >
                    <div className="w-14 h-14 bg-zinc-900 flex-shrink-0 overflow-hidden">
                      <img
                        src={(typeof item.product.images?.[0] === 'object' ? item.product.images[0]?.url : item.product.images?.[0]) || 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80'}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-off-white truncate">{item.product.name}</p>
                      <p className="text-[10px] text-zinc-500">
                        {item.size && `${item.size} · `}{item.quantity}x
                      </p>
                    </div>
                    <span className="text-xs text-off-white whitespace-nowrap">
                      {formatPrice((item.product.discountPrice || item.product.price) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-sm border-t border-zinc-700 pt-4">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-bold text-off-white pt-2 border-t border-zinc-700">
                  <span>Total</span>
                  <span>{formatPrice(cartTotal + shipping)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
