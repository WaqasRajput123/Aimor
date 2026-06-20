import { AnimatePresence, motion } from 'framer-motion'
import { useContext, useEffect, useRef, useState } from 'react'
import { FiMenu, FiSearch, FiShoppingBag, FiUser, FiX } from 'react-icons/fi'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import useAuth from '../hooks/useAuth'

const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Hoodies', to: '/shop?category=Hoodies' },
  { label: 'Tees', to: '/shop?category=Oversized T-Shirts' },
  { label: 'Sweatshirts', to: '/shop?category=Sweatshirts' },
  { label: 'Tracksuits', to: '/shop?category=Tracksuits' },
]

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth()
  const { cartCount } = useContext(CartContext)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const searchRef = useRef(null)
  const userMenuRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus()
  }, [searchOpen])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-primary/95 backdrop-blur-md border-b border-zinc-800' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden text-off-white p-1"
              aria-label="Open menu"
            >
              <FiMenu size={22} />
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="font-display text-xl md:text-2xl tracking-[0.5em] uppercase text-off-white font-bold"
            >
              AIMOR
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(({ label, to }) => (
                <NavLink key={to} to={to} className="nav-link">
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-4">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="text-zinc-300 hover:text-off-white transition-colors"
                aria-label="Search"
              >
                <FiSearch size={20} />
              </button>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative text-zinc-300 hover:text-off-white transition-colors"
                aria-label={`Cart, ${cartCount} items`}
              >
                <FiShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold text-primary text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Link>

              {/* User */}
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="text-zinc-300 hover:text-off-white transition-colors"
                    aria-label="User menu"
                  >
                    <FiUser size={20} />
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-8 w-48 bg-secondary border border-zinc-700 py-2 z-50"
                      >
                        <div className="px-4 py-2 border-b border-zinc-700">
                          <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                        </div>
                        <Link
                          to="/profile"
                          className="block px-4 py-2.5 text-xs tracking-widest uppercase text-zinc-300 hover:text-off-white hover:bg-zinc-800 transition-colors"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          Profile
                        </Link>
                        <Link
                          to="/orders"
                          className="block px-4 py-2.5 text-xs tracking-widest uppercase text-zinc-300 hover:text-off-white hover:bg-zinc-800 transition-colors"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          My Orders
                        </Link>
                        {isAdmin && (
                          <Link
                            to="/admin"
                            className="block px-4 py-2.5 text-xs tracking-widest uppercase text-gold hover:text-yellow-400 hover:bg-zinc-800 transition-colors"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            Admin Panel
                          </Link>
                        )}
                        <button
                          onClick={() => { logout(); setUserMenuOpen(false) }}
                          className="block w-full text-left px-4 py-2.5 text-xs tracking-widest uppercase text-zinc-300 hover:text-off-white hover:bg-zinc-800 transition-colors"
                        >
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link to="/login" className="nav-link hidden md:block">
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 z-50 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-secondary z-50 md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-zinc-700">
                <span className="font-display text-xl tracking-[0.4em] uppercase text-off-white font-bold">
                  AIMOR
                </span>
                <button onClick={() => setMobileOpen(false)} className="text-zinc-400">
                  <FiX size={22} />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-6">
                {NAV_LINKS.map(({ label, to }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className="block px-6 py-4 text-xs tracking-widest uppercase text-zinc-300 hover:text-off-white hover:bg-zinc-800 transition-colors border-b border-zinc-800"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
              <div className="p-6 border-t border-zinc-700">
                {user ? (
                  <div className="space-y-3">
                    <Link
                      to="/profile"
                      onClick={() => setMobileOpen(false)}
                      className="block text-xs tracking-widest uppercase text-zinc-300"
                    >
                      Profile
                    </Link>
                    <Link
                      to="/orders"
                      onClick={() => setMobileOpen(false)}
                      className="block text-xs tracking-widest uppercase text-zinc-300"
                    >
                      My Orders
                    </Link>
                    <button
                      onClick={() => { logout(); setMobileOpen(false) }}
                      className="text-xs tracking-widest uppercase text-zinc-400"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-outline w-full text-center block"
                  >
                    Login
                  </Link>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-primary/98 backdrop-blur-md z-50 flex items-center justify-center px-6"
          >
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-6 right-6 text-zinc-400 hover:text-off-white"
            >
              <FiX size={24} />
            </button>
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="w-full max-w-2xl"
            >
              <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-4">Search</p>
              <form onSubmit={handleSearch}>
                <div className="flex border-b border-zinc-600 pb-2">
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for hoodies, tees, tracksuits..."
                    className="flex-1 bg-transparent text-off-white text-xl font-display placeholder-zinc-600 focus:outline-none"
                  />
                  <button type="submit" className="text-zinc-400 hover:text-gold pl-4">
                    <FiSearch size={24} />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
