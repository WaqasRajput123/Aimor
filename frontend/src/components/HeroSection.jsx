import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1400&q=80"
          alt="AIMOR Hero"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/20 to-primary" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-primary/60" />
      </div>

      {/* Decorative lines */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-zinc-600" />
        <span className="text-[10px] tracking-[0.4em] uppercase text-zinc-600 rotate-90 whitespace-nowrap">
          Premium Streetwear
        </span>
        <div className="w-px h-24 bg-gradient-to-b from-zinc-600 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.5em] uppercase text-gold mb-6"
        >
          New Collection — SS 2025
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-off-white leading-none tracking-tight mb-8"
        >
          Wear the
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-off-white">
            Silence.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base md:text-lg text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Premium streetwear designed for those who let their presence do the talking. Minimal. Intentional. Enduring.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/shop" className="btn-primary flex items-center gap-3">
            Shop Collection
            <FiArrowRight size={16} />
          </Link>
          <Link to="/shop?category=Hoodies" className="btn-outline">
            View Hoodies
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center justify-center gap-12 mt-20"
        >
          {[
            { value: '400GSM', label: 'Premium Cotton' },
            { value: '100%', label: 'Authentic Quality' },
            { value: '5K+', label: 'Happy Customers' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-xl font-bold text-off-white">{value}</p>
              <p className="text-[10px] tracking-widest uppercase text-zinc-500 mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-zinc-600">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-zinc-600 to-transparent"
        />
      </motion.div>
    </section>
  )
}

export default HeroSection
