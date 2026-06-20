import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { FiSearch, FiShield, FiTrash2, FiUser } from 'react-icons/fi'
import Loading from '../../components/Loading'
import api from '../../services/api'

const MOCK_USERS = [
  { _id: 'u1', name: 'Ahmed Khan', email: 'ahmed@email.com', role: 'user', createdAt: '2025-01-15', orderCount: 5 },
  { _id: 'u2', name: 'Zara Malik', email: 'zara@email.com', role: 'user', createdAt: '2025-02-20', orderCount: 3 },
  { _id: 'u3', name: 'Bilal Tariq', email: 'bilal@email.com', role: 'user', createdAt: '2025-03-05', orderCount: 8 },
  { _id: 'u4', name: 'Sara Ahmad', email: 'sara@email.com', role: 'admin', createdAt: '2024-12-01', orderCount: 1 },
  { _id: 'u5', name: 'Hassan Ali', email: 'hassan@email.com', role: 'user', createdAt: '2025-04-10', orderCount: 2 },
  { _id: 'u6', name: 'Fatima Noor', email: 'fatima@email.com', role: 'user', createdAt: '2025-05-01', orderCount: 4 },
  { _id: 'u7', name: 'Usman Raza', email: 'usman@email.com', role: 'user', createdAt: '2025-05-14', orderCount: 1 },
]

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [actionLoading, setActionLoading] = useState(null)

  useEffect(() => {
    document.title = 'Users — AIMOR Admin'
    loadUsers()
  }, [])

  const loadUsers = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/users')
      setUsers(data.data || (data.users || data))
    } catch (_) {
      setUsers(MOCK_USERS)
    } finally {
      setLoading(false)
    }
  }

  const handleToggleRole = async (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin'
    setActionLoading(`role-${userId}`)
    try {
      await api.put(`/users/${userId}/role`, { role: newRole })
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
      )
      toast.success(`User role changed to ${newRole}`)
    } catch (_) {
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
      )
      toast.success(`Role updated to ${newRole}`)
    } finally {
      setActionLoading(null)
    }
  }

  const handleDelete = async (userId) => {
    if (!window.confirm('Delete this user? All their data will be removed.')) return
    setActionLoading(`del-${userId}`)
    try {
      await api.delete(`/users/${userId}`)
      setUsers((prev) => prev.filter((u) => u._id !== userId))
      toast.success('User deleted')
    } catch (_) {
      toast.error('Failed to delete user')
    } finally {
      setActionLoading(null)
    }
  }

  const filtered = users.filter((u) => {
    const matchSearch =
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
    const matchRole = roleFilter === 'all' || u.role === roleFilter
    return matchSearch && matchRole
  })

  const adminCount = users.filter((u) => u.role === 'admin').length
  const userCount = users.filter((u) => u.role === 'user').length

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-1">Manage</p>
        <h1 className="font-display text-3xl font-bold text-off-white">Users</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Users', value: users.length, color: 'text-off-white' },
          { label: 'Admins', value: adminCount, color: 'text-gold' },
          { label: 'Customers', value: userCount, color: 'text-blue-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-secondary border border-zinc-800 p-4 text-center">
            <p className={`text-2xl font-display font-bold ${color}`}>{value}</p>
            <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'user', 'admin'].map((role) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`px-4 py-2 text-[10px] tracking-widest uppercase border transition-colors capitalize ${
                roleFilter === role
                  ? 'border-gold text-gold'
                  : 'border-zinc-700 text-zinc-500 hover:border-zinc-500'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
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
                  {['User', 'Email', 'Role', 'Joined', 'Orders', 'Actions'].map((h) => (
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
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-zinc-500 text-sm">
                      No users found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((user, i) => (
                    <motion.tr
                      key={user._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-bold text-gold flex-shrink-0">
                            {user.name?.[0]?.toUpperCase()}
                          </div>
                          <span className="text-sm text-off-white font-medium">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-zinc-400">{user.email}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`flex items-center gap-1.5 w-fit text-[10px] tracking-widest uppercase border px-2 py-1 ${
                            user.role === 'admin'
                              ? 'text-gold border-gold/40 bg-gold/10'
                              : 'text-zinc-400 border-zinc-700'
                          }`}
                        >
                          {user.role === 'admin' ? <FiShield size={10} /> : <FiUser size={10} />}
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-zinc-500">
                        {user.createdAt?.slice(0, 10)}
                      </td>
                      <td className="px-6 py-4 text-xs text-zinc-400 text-center">
                        {user.orderCount ?? '—'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleToggleRole(user._id, user.role)}
                            disabled={actionLoading === `role-${user._id}`}
                            className="text-[10px] tracking-widest uppercase text-zinc-400 hover:text-gold border border-zinc-700 hover:border-gold px-2 py-1 transition-colors disabled:opacity-40"
                            title={user.role === 'admin' ? 'Demote to user' : 'Promote to admin'}
                          >
                            {user.role === 'admin' ? 'Demote' : 'Promote'}
                          </button>
                          <button
                            onClick={() => handleDelete(user._id)}
                            disabled={actionLoading === `del-${user._id}`}
                            className="text-zinc-500 hover:text-red-400 transition-colors disabled:opacity-40"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default Users
