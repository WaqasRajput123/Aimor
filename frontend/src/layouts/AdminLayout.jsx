import { useState } from 'react'
import {
  FiBox,
  FiGrid,
  FiLogOut,
  FiMenu,
  FiPackage,
  FiUsers,
  FiX,
} from 'react-icons/fi'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/admin', icon: FiGrid, end: true },
  { label: 'Products', to: '/admin/products', icon: FiBox },
  { label: 'Orders', to: '/admin/orders', icon: FiPackage },
  { label: 'Users', to: '/admin/users', icon: FiUsers },
]

const AdminLayout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const Sidebar = ({ mobile = false }) => (
    <aside
      className={`${
        mobile ? 'fixed inset-y-0 left-0 z-50 w-64 flex flex-col' : 'hidden lg:flex lg:flex-col w-64 fixed inset-y-0'
      } bg-secondary border-r border-zinc-800`}
    >
      <div className="flex items-center justify-between px-6 h-16 border-b border-zinc-800">
        <Link
          to="/"
          className="font-display text-lg tracking-[0.4em] uppercase text-off-white font-bold"
        >
          AIMOR
        </Link>
        {mobile && (
          <button onClick={() => setSidebarOpen(false)} className="text-zinc-400">
            <FiX size={20} />
          </button>
        )}
      </div>

      <div className="px-4 py-3 border-b border-zinc-800">
        <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-500">Admin Panel</p>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {NAV_ITEMS.map(({ label, to, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 text-xs tracking-widest uppercase mb-1 transition-colors ${
                isActive
                  ? 'bg-zinc-800 text-gold'
                  : 'text-zinc-400 hover:text-off-white hover:bg-zinc-800/50'
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="mb-3">
          <p className="text-xs text-zinc-300 truncate">{user?.name}</p>
          <p className="text-[10px] text-zinc-600 truncate">{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-xs tracking-widest uppercase text-zinc-400 hover:text-red-400 transition-colors"
        >
          <FiLogOut size={14} />
          Logout
        </button>
      </div>
    </aside>
  )

  return (
    <div className="min-h-screen bg-primary flex">
      <Sidebar />

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <Sidebar mobile />
        </>
      )}

      {/* Main area */}
      <div className="flex-1 lg:ml-64 flex flex-col">
        <header className="h-16 bg-secondary border-b border-zinc-800 flex items-center px-6 lg:px-8">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-zinc-400 mr-4"
          >
            <FiMenu size={20} />
          </button>
          <h1 className="text-xs tracking-[0.3em] uppercase text-zinc-400">Admin</h1>
        </header>
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
