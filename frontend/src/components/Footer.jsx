import { FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-secondary border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link
              to="/"
              className="font-display text-2xl tracking-[0.5em] uppercase text-off-white font-bold"
            >
              AIMOR
            </Link>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-sm">
              Premium streetwear for those who move with intention. Crafted for the streets. Built to last.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-gold hover:border-gold transition-colors"
              >
                <FiInstagram size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-gold hover:border-gold transition-colors"
              >
                <FiTwitter size={16} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-gold hover:border-gold transition-colors"
              >
                <FiYoutube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-6">Navigate</h3>
            <ul className="space-y-3">
              {[
                { label: 'Shop All', to: '/shop' },
                { label: 'Hoodies', to: '/shop?category=Hoodies' },
                { label: 'Oversized Tees', to: '/shop?category=Oversized T-Shirts' },
                { label: 'Sweatshirts', to: '/shop?category=Sweatshirts' },
                { label: 'Tracksuits', to: '/shop?category=Tracksuits' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-zinc-400 hover:text-off-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-6">Support</h3>
            <ul className="space-y-3">
              {[
                { label: 'My Account', to: '/profile' },
                { label: 'Track Order', to: '/orders' },
                { label: 'Returns & Exchanges', to: '#' },
                { label: 'Size Guide', to: '#' },
                { label: 'Contact Us', to: '#' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-zinc-400 hover:text-off-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600 tracking-wider">
            © {year} AIMOR. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="#" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
