import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FiPackage } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Loading from '../components/Loading'
import { orderService } from '../services/orderService'
import { formatPrice } from '../utils/formatPrice'

const STATUS_COLORS = {
  Pending: 'text-yellow-400 bg-yellow-900/30 border-yellow-800',
  Processing: 'text-blue-400 bg-blue-900/30 border-blue-800',
  Shipped: 'text-purple-400 bg-purple-900/30 border-purple-800',
  Delivered: 'text-green-400 bg-green-900/30 border-green-800',
  Cancelled: 'text-red-400 bg-red-900/30 border-red-800',
}

const MOCK_ORDERS = [
  {
    _id: 'ORD-001',
    createdAt: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
    status: 'Shipped',
    totalAmount: 7050,
    items: [{ name: 'Obsidian Oversized Hoodie', quantity: 1, size: 'L' }],
  },
  {
    _id: 'ORD-002',
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
    status: 'Delivered',
    totalAmount: 3050,
    items: [{ name: 'Monochrome Oversized Tee', quantity: 1, size: 'M' }],
  },
]

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = 'My Orders — AIMOR'
    loadOrders()
  }, [])

  const loadOrders = async () => {
    setLoading(true)
    try {
      const data = await orderService.getMyOrders()
      setOrders(data.data || (data.orders || data))
    } catch (_) {
      setOrders(MOCK_ORDERS)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-primary pt-20">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-10">
          <p className="section-subtitle">History</p>
          <h1 className="section-title">My Orders</h1>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loading size="lg" />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <FiPackage size={48} className="text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-400 mb-2">No orders yet.</p>
            <Link to="/shop" className="btn-primary mt-6 inline-block">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-secondary border border-zinc-800 p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <p className="text-xs text-zinc-500 tracking-wider">Order ID</p>
                    <p className="text-sm font-mono text-gold">{order._id}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-zinc-500">
                      {new Date(order.createdAt).toLocaleDateString('en-PK', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                    <span
                      className={`inline-block text-[10px] tracking-widest uppercase border px-2 py-0.5 mt-1 ${
                        STATUS_COLORS[order.orderStatus || order.status] || 'text-zinc-400 bg-zinc-800 border-zinc-700'
                      }`}
                    >
                      {order.orderStatus || order.status}
                    </span>
                  </div>
                </div>

                <div className="border-t border-zinc-800 pt-4">
                  <div className="space-y-1 mb-4">
                    {(order.products || order.items)?.map((item, j) => (
                      <p key={j} className="text-sm text-zinc-400">
                        {item.name} {item.size && `(${item.size})`} × {item.quantity}
                      </p>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500 tracking-wider">Total</span>
                    <span className="text-sm font-semibold text-off-white">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders
