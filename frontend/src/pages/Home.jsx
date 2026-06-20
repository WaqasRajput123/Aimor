import { motion } from 'framer-motion'
import { useContext, useEffect, useState } from 'react'
import { FiArrowRight, FiStar } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import HeroSection from '../components/HeroSection'
import Loading from '../components/Loading'
import ProductCard from '../components/ProductCard'
import { ProductContext } from '../context/ProductContext'

const CATEGORIES = ['Hoodies', 'Oversized T-Shirts', 'Sweatshirts', 'Tracksuits']

const TESTIMONIALS = [
  {
    name: 'Ahmed K.',
    location: 'Karachi',
    rating: 5,
    text: 'The Obsidian Hoodie is genuinely the best piece of clothing I own. The weight, the fit — everything is perfect. Worth every rupee.',
  },
  {
    name: 'Zara M.',
    location: 'Lahore',
    rating: 5,
    text: 'AIMOR changed how I think about streetwear. The Phantom Sweatshirt is so clean and the quality is insane. Fast delivery too.',
  },
  {
    name: 'Bilal T.',
    location: 'Islamabad',
    rating: 5,
    text: 'I bought the tracksuit for the gym and now I wear it everywhere. Literally nowhere else sells something like this in Pakistan.',
  },
]

const Home = () => {
  const { featured, newArrivals, loading } = useContext(ProductContext)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    document.title = 'AIMOR — Premium Streetwear'
  }, [])

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <div className="bg-primary">
      {/* Hero */}
      <HeroSection />

      {/* Featured Products */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-subtitle">Curated Picks</p>
            <h2 className="section-title">Featured</h2>
          </div>
          <Link
            to="/shop"
            className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase text-zinc-400 hover:text-gold transition-colors"
          >
            View All <FiArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loading size="lg" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.slice(0, 8).map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        )}

        <div className="flex justify-center mt-10 md:hidden">
          <Link to="/shop" className="btn-outline">
            View All Products
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-secondary">
        <div className="px-4 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-subtitle">Browse by Category</p>
            <h2 className="section-title">Our Range</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => (
              <CategoryCard key={cat} name={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-subtitle">Just Dropped</p>
            <h2 className="section-title">New Arrivals</h2>
          </div>
          <Link
            to="/shop?sort=newest"
            className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase text-zinc-400 hover:text-gold transition-colors"
          >
            See More <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {(newArrivals.length > 0 ? newArrivals : featured.filter((p) => p.isNew)).slice(0, 4).map((product, i) => (
            <ProductCard key={product._id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="bg-gold overflow-hidden py-4">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="flex items-center gap-0 whitespace-nowrap"
        >
          {[...Array(10)].map((_, i) => (
            <span
              key={i}
              className="font-display text-primary text-sm font-bold tracking-[0.3em] uppercase px-10"
            >
              AIMOR Premium Streetwear — Crafted for the Streets —
            </span>
          ))}
        </motion.div>
      </div>

      {/* Testimonials */}
      <section className="py-24 bg-secondary">
        <div className="px-4 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-subtitle">Real Talk</p>
            <h2 className="section-title">What People Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, location, rating, text }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-primary p-8 border border-zinc-800"
              >
                <div className="flex mb-4">
                  {[...Array(rating)].map((_, j) => (
                    <FiStar
                      key={j}
                      size={14}
                      className="text-gold"
                      style={{ fill: '#c9a84c' }}
                    />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed mb-6">"{text}"</p>
                <div>
                  <p className="text-xs font-semibold text-off-white tracking-wider">{name}</p>
                  <p className="text-[10px] text-zinc-500 tracking-widest uppercase mt-0.5">{location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="section-subtitle">Stay in the loop</p>
          <h2 className="section-title mb-4">Be First.</h2>
          <p className="text-zinc-400 text-sm mb-10 leading-relaxed">
            Drop alerts, exclusive restocks, and early access — straight to your inbox. No spam, just signal.
          </p>
          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-gold px-8 py-6 inline-block"
            >
              <p className="text-gold text-sm tracking-widest uppercase">You're in. Check your inbox.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="input-field flex-1"
              />
              <button type="submit" className="btn-gold whitespace-nowrap">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home
