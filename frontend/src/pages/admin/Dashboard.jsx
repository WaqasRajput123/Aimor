import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  FiArrowUp,
  FiBox,
  FiDollarSign,
  FiPackage,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import Loading from '../../components/Loading'
import { orderService } from '../../services/orderService'
import { formatPrice } from '../../utils/formatPrice'

const MOCK_STATS = {
  totalRevenue: 485600,
  totalOrders: 142,
  totalProducts: 24,
  totalUsers: 318,
  revenueGrowth: 18.4,
  ordersGrowth: 12.1,
}

const MOCK_MONTHLY = [
  { month: 'Jan', revenue: 28000, orders: 12 },
  { month: 'Feb', revenue: 35000, orders: 15 },
  { month: 'Mar', revenue: 42000, orders: 19 },
  { month: 'Apr', revenue: 38000, orders: 17 },
  { month: 'May', revenue: 55000, orders: 24 },
  { month: 'Jun', revenue: 62000, orders: 28 },
  { month: 'Jul', revenue: 58000, orders: 26 },
  { month: 'Aug', revenue: 71000, orders: 31 },
  { month: 'Sep', revenue: 65000, orders: 29 },
  { month: 'Oct', revenue: 80000, orders: 35 },
  { month: 'Nov', revenue: 92000, orders: 41 },
  { month: 'Dec', revenue: 48600, orders: 22 },
]

const MOCK_RECENT_ORDERS = [
  { _id: 'ORD-142', user: 'Ahmed Khan', amount: 6800, status: 'Pending', date: '2025-06-01' },
  { _id: 'ORD-141', user: 'Zara Malik', amount: 3050, status: 'Shipped', date: '2025-05-31' },
  { _id: 'ORD-140', user: 'Bilal Tariq', amount: 14000, status: 'Processing', date: '2025-05-30' },
  { _id: 'ORD-139', user: 'Sara Ahmad', amount: 8500, status: 'Delivered', date: '2025-05-29' },
  { _id: 'ORD-138', user: 'Hassan Ali', amount: 4000, status: 'Delivered', date: '2025-05-28' },
]

const STATUS_COLORS = {
  Pending: 'text-yellow-400',
  Processing: 'text-blue-400',
  Shipped: 'text-purple-400',
  Delivered: 'text-green-400',
  Cancelled: 'text-red-400',
}

const MiniBarChart = ({ data, valueKey, color = '#c9a84c' }) => {
  const max = Math.max(...data.map((d) => d[valueKey]))
  return (
    <div className="flex items-end gap-1 h-20">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full rounded-sm transition-all duration-500"
            style={{
              height: `${(d[valueKey] / max) * 64}px`,
              backgroundColor: color,
              opacity: i === data.length - 1 ? 0.4 : 0.8,
            }}
          />
        </div>
      ))}
    </div>
  )
}

const StatCard = ({ icon: Icon, label, value, growth, color, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.08 }}
    className="bg-secondary border border-zinc-800 p-6"
  >
    <div className="flex items-start justify-between mb-4">
      <div className={`w-10 h-10 flex items-center justify-center ${color} bg-opacity-10`}>
        <Icon size={18} className={color} />
      </div>
      {growth !== undefined && (
        <span className="flex items-center gap-1 text-xs text-green-400">
          <FiArrowUp size={10} />
          {growth}%
        </span>
      )}
    </div>
    <p className="text-2xl font-display font-bold text-off-white mb-1">{value}</p>
    <p className="text-xs tracking-widest uppercase text-zinc-500">{label}</p>
  </motion.div>
)

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = 'Dashboard — AIMOR Admin'
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const data = await orderService.getStats()
      const statsObj = data.data || MOCK_STATS
      setStats(statsObj)

      const normalizedOrders = (statsObj.recentOrders || []).map(o => ({
        _id: o._id,
        user: o.user?.name || o.user || 'Guest',
        amount: o.totalAmount,
        status: o.orderStatus,
        date: o.createdAt?.slice(0, 10)
      }))
      setRecentOrders(normalizedOrders.length > 0 ? normalizedOrders : MOCK_RECENT_ORDERS)
    } catch (_) {
      setStats(MOCK_STATS)
      setRecentOrders(MOCK_RECENT_ORDERS)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loading size="lg" />
      </div>
    )
  }

  const s = stats || MOCK_STATS

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-1">Overview</p>
        <h1 className="font-display text-3xl font-bold text-off-white">Dashboard</h1>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={FiDollarSign}
          label="Total Revenue"
          value={formatPrice(s.totalRevenue)}
          growth={s.revenueGrowth}
          color="text-gold"
          index={0}
        />
        <StatCard
          icon={FiPackage}
          label="Total Orders"
          value={s.totalOrders}
          growth={s.ordersGrowth}
          color="text-blue-400"
          index={1}
        />
        <StatCard
          icon={FiBox}
          label="Products"
          value={s.totalProducts}
          color="text-purple-400"
          index={2}
        />
        <StatCard
          icon={FiUsers}
          label="Customers"
          value={s.totalUsers}
          color="text-green-400"
          index={3}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Revenue */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-secondary border border-zinc-800 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-zinc-500">Monthly Revenue</p>
              <p className="text-xl font-display font-bold text-off-white mt-1">
                {formatPrice(MOCK_MONTHLY.reduce((s, m) => s + m.revenue, 0))}
              </p>
            </div>
            <FiTrendingUp className="text-gold" size={20} />
          </div>
          <MiniBarChart data={MOCK_MONTHLY} valueKey="revenue" color="#c9a84c" />
          <div className="flex justify-between mt-2">
            {MOCK_MONTHLY.filter((_, i) => i % 3 === 0).map(({ month }) => (
              <span key={month} className="text-[10px] text-zinc-600 uppercase">
                {month}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Monthly Orders */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
          className="bg-secondary border border-zinc-800 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-zinc-500">Monthly Orders</p>
              <p className="text-xl font-display font-bold text-off-white mt-1">
                {MOCK_MONTHLY.reduce((s, m) => s + m.orders, 0)} orders
              </p>
            </div>
            <FiPackage className="text-blue-400" size={20} />
          </div>
          <MiniBarChart data={MOCK_MONTHLY} valueKey="orders" color="#60a5fa" />
          <div className="flex justify-between mt-2">
            {MOCK_MONTHLY.filter((_, i) => i % 3 === 0).map(({ month }) => (
              <span key={month} className="text-[10px] text-zinc-600 uppercase">
                {month}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-secondary border border-zinc-800"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
          <h2 className="text-xs tracking-widest uppercase text-zinc-400">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                {['Order ID', 'Customer', 'Amount', 'Status', 'Date'].map((h) => (
                  <th
                    key={h}
                    className="text-left text-[10px] tracking-widest uppercase text-zinc-500 px-6 py-3"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, i) => (
                <tr
                  key={order._id}
                  className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                >
                  <td className="px-6 py-4 font-mono text-xs text-gold">{order._id}</td>
                  <td className="px-6 py-4 text-sm text-off-white">{order.user}</td>
                  <td className="px-6 py-4 text-sm text-off-white">{formatPrice(order.amount)}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs ${STATUS_COLORS[order.status] || 'text-zinc-400'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-zinc-500">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard
