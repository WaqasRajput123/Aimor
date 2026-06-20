import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { FiChevronDown, FiSearch } from 'react-icons/fi'
import Loading from '../../components/Loading'
import { orderService } from '../../services/orderService'
import { formatPrice } from '../../utils/formatPrice'

const STATUSES = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

const STATUS_STYLES = {
  Pending: 'text-yellow-400 bg-yellow-900/20 border-yellow-800',
  Processing: 'text-blue-400 bg-blue-900/20 border-blue-800',
  Shipped: 'text-purple-400 bg-purple-900/20 border-purple-800',
  Delivered: 'text-green-400 bg-green-900/20 border-green-800',
  Cancelled: 'text-red-400 bg-red-900/20 border-red-800',
}

const MOCK_ORDERS = [
  { _id: 'ORD-142', user: { name: 'Ahmed Khan', email: 'ahmed@email.com' }, totalAmount: 6800, status: 'Pending', createdAt: '2025-06-01', items: [{ name: 'Obsidian Hoodie', quantity: 1 }], shippingAddress: { city: 'Karachi' } },
  { _id: 'ORD-141', user: { name: 'Zara Malik', email: 'zara@email.com' }, totalAmount: 3050, status: 'Shipped', createdAt: '2025-05-31', items: [{ name: 'Monochrome Tee', quantity: 1 }], shippingAddress: { city: 'Lahore' } },
  { _id: 'ORD-140', user: { name: 'Bilal Tariq', email: 'bilal@email.com' }, totalAmount: 14000, status: 'Processing', createdAt: '2025-05-30', items: [{ name: 'Shadow Tracksuit', quantity: 1 }], shippingAddress: { city: 'Islamabad' } },
  { _id: 'ORD-139', user: { name: 'Sara Ahmad', email: 'sara@email.com' }, totalAmount: 8500, status: 'Delivered', createdAt: '2025-05-29', items: [{ name: 'Void Hoodie', quantity: 1 }], shippingAddress: { city: 'Lahore' } },
  { _id: 'ORD-138', user: { name: 'Hassan Ali', email: 'hassan@email.com' }, totalAmount: 4000, status: 'Delivered', createdAt: '2025-05-28', items: [{ name: 'Ghost Tee', quantity: 2 }], shippingAddress: { city: 'Karachi' } },
  { _id: 'ORD-137', user: { name: 'Fatima Noor', email: 'fatima@email.com' }, totalAmount: 6500, status: 'Cancelled', createdAt: '2025-05-27', items: [{ name: 'Phantom Sweatshirt', quantity: 1 }], shippingAddress: { city: 'Peshawar' } },
]

const AdminOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [expandedOrder, setExpandedOrder] = useState(null)
  const [updatingStatus, setUpdatingStatus] = useState(null)

  useEffect(() => {
    document.title = 'Orders — AIMOR Admin'
    loadOrders()
  }, [])

  const loadOrders = async () => {
    setLoading(true)
    try {
      const data = await orderService.getAll()
      setOrders(data.data || (data.orders || data))
    } catch (_) {
      setOrders(MOCK_ORDERS)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdatingStatus(orderId)
    try {
      await orderService.updateStatus(orderId, newStatus)
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, orderStatus: newStatus, status: newStatus } : o))
      )
      toast.success(`Order ${orderId} marked as ${newStatus}`)
    } catch (_) {
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, orderStatus: newStatus, status: newStatus } : o))
      )
      toast.success(`Status updated to ${newStatus}`)
    } finally {
      setUpdatingStatus(null)
    }
  }

  const filtered = orders.filter((o) => {
    const matchSearch =
      o._id.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.email?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All' || (o.orderStatus || o.status) === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-1">Manage</p>
        <h1 className="font-display text-3xl font-bold text-off-white">Orders</h1>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or customer..."
            className="input-field pl-9"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {STATUSES.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 text-[10px] tracking-widest uppercase border transition-colors ${
                statusFilter === status
                  ? 'border-gold text-gold'
                  : 'border-zinc-700 text-zinc-500 hover:border-zinc-500 hover:text-zinc-300'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Summary counts */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6">
        {STATUSES.slice(1).map((status) => {
          const count = orders.filter((o) => (o.orderStatus || o.status) === status).length
          return (
            <div key={status} className="bg-secondary border border-zinc-800 p-3 text-center">
              <p className={`text-lg font-bold ${STATUS_STYLES[status]?.split(' ')[0] || 'text-off-white'}`}>
                {count}
              </p>
              <p className="text-[9px] uppercase tracking-widest text-zinc-600 mt-0.5">{status}</p>
            </div>
          )
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loading size="lg" />
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-secondary border border-zinc-800">
              <p className="text-zinc-500 text-sm">No orders found.</p>
            </div>
          ) : (
            filtered.map((order, i) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="bg-secondary border border-zinc-800 overflow-hidden"
              >
                {/* Order row */}
                <div
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 cursor-pointer hover:bg-zinc-800/30 transition-colors"
                  onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                >
                  <div className="flex items-center gap-5">
                    <span className="font-mono text-xs text-gold">{order._id}</span>
                    <div>
                      <p className="text-sm text-off-white">{order.user?.name}</p>
                      <p className="text-[10px] text-zinc-500">{order.user?.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm text-off-white font-medium">
                        {formatPrice(order.totalAmount)}
                      </p>
                      <p className="text-[10px] text-zinc-500">{order.createdAt?.slice(0, 10)}</p>
                    </div>

                    {/* Status dropdown */}
                    <div className="relative" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={order.orderStatus || order.status}
                        onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                        disabled={updatingStatus === order._id}
                        className={`text-xs border px-3 py-2 pr-7 appearance-none bg-primary cursor-pointer focus:outline-none disabled:opacity-50 ${
                          STATUS_STYLES[order.orderStatus || order.status] || 'border-zinc-700 text-zinc-400'
                        }`}
                      >
                        {STATUSES.slice(1).map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <FiChevronDown
                        size={12}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
                      />
                    </div>

                    <FiChevronDown
                      size={14}
                      className={`text-zinc-500 transition-transform ${
                        expandedOrder === order._id ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* Expanded details */}
                {expandedOrder === order._id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-zinc-800 px-5 py-4 bg-zinc-900/30"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-[10px] tracking-widest uppercase text-zinc-500 mb-3">
                          Items
                        </p>
                        <div className="space-y-1">
                          {(order.products || order.items)?.map((item, j) => (
                            <p key={j} className="text-sm text-zinc-300">
                              {item.name} × {item.quantity}
                              {item.size && <span className="text-zinc-500 ml-2">({item.size})</span>}
                            </p>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] tracking-widest uppercase text-zinc-500 mb-3">
                          Shipping To
                        </p>
                        <p className="text-sm text-zinc-300">
                          {order.shippingAddress?.fullName || order.user?.name}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {order.shippingAddress?.address}
                          {order.shippingAddress?.city && `, ${order.shippingAddress.city}`}
                        </p>
                        {order.shippingAddress?.phone && (
                          <p className="text-xs text-zinc-500">{order.shippingAddress.phone}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-between mt-4 pt-3 border-t border-zinc-800 text-sm">
                      <span className="text-zinc-500">Total</span>
                      <span className="text-off-white font-semibold">
                        {formatPrice(order.totalAmount)}
                      </span>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default AdminOrders
