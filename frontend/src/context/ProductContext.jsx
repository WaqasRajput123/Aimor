import { createContext, useCallback, useEffect, useState } from 'react'
import { productService } from '../services/productService'

export const ProductContext = createContext(null)

export const ProductProvider = ({ children }) => {
  const [featured, setFeatured] = useState([])
  const [newArrivals, setNewArrivals] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchFeatured = useCallback(async () => {
    setLoading(true)
    try {
      const data = await productService.getFeatured()
      setFeatured(data.data || (data.products || data))
    } catch (_) {
      // Use mock data if backend not running
      setFeatured(MOCK_PRODUCTS.slice(0, 6))
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchNewArrivals = useCallback(async () => {
    try {
      const data = await productService.getNewArrivals()
      setNewArrivals(data.data || (data.products || data))
    } catch (_) {
      setNewArrivals(MOCK_PRODUCTS.slice(0, 4))
    }
  }, [])

  useEffect(() => {
    fetchFeatured()
    fetchNewArrivals()
  }, [])

  return (
    <ProductContext.Provider value={{ featured, newArrivals, loading, fetchFeatured }}>
      {children}
    </ProductContext.Provider>
  )
}

// Mock data for offline/development use
export const MOCK_PRODUCTS = [
  {
    _id: '1',
    name: 'Obsidian Oversized Hoodie',
    category: 'Hoodies',
    price: 8500,
    discountPrice: 6800,
    images: ['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Charcoal'],
    stock: 25,
    rating: 4.8,
    numReviews: 124,
    isNew: true,
    isFeatured: true,
    description: 'Premium heavyweight hoodie crafted from 400GSM cotton. Structured silhouette with an oversized fit.',
  },
  {
    _id: '2',
    name: 'Monochrome Oversized Tee',
    category: 'Oversized T-Shirts',
    price: 3500,
    discountPrice: 2800,
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Grey'],
    stock: 40,
    rating: 4.6,
    numReviews: 89,
    isNew: true,
    isFeatured: true,
    description: 'Ultra-soft 230GSM oversized tee. Dropped shoulders and extended length for the perfect street silhouette.',
  },
  {
    _id: '3',
    name: 'Phantom Sweatshirt',
    category: 'Sweatshirts',
    price: 6500,
    discountPrice: null,
    images: ['https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=600&q=80'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Off-White'],
    stock: 18,
    rating: 4.9,
    numReviews: 67,
    isNew: false,
    isFeatured: true,
    description: 'Heavyweight French terry sweatshirt with minimal branding. Built for the streets, refined for everywhere else.',
  },
  {
    _id: '4',
    name: 'Shadow Tracksuit',
    category: 'Tracksuits',
    price: 14000,
    discountPrice: 11500,
    images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black'],
    stock: 12,
    rating: 4.7,
    numReviews: 43,
    isNew: true,
    isFeatured: true,
    description: 'Coordinated tracksuit set in premium tech fleece. Tapered joggers with matching zip-up jacket.',
  },
  {
    _id: '5',
    name: 'Void Hoodie',
    category: 'Hoodies',
    price: 9000,
    discountPrice: 7200,
    images: ['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Black'],
    stock: 8,
    rating: 5.0,
    numReviews: 31,
    isNew: false,
    isFeatured: true,
    description: 'Limited edition heavyweight hoodie. 450GSM fleece with washed finish for a vintage premium look.',
  },
  {
    _id: '6',
    name: 'Ghost Oversized Tee',
    category: 'Oversized T-Shirts',
    price: 4000,
    discountPrice: null,
    images: ['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black'],
    stock: 55,
    rating: 4.5,
    numReviews: 102,
    isNew: false,
    isFeatured: false,
    description: 'Clean minimal tee with signature AIMOR dropped logo. Relaxed boxy fit, 100% ring-spun cotton.',
  },
]
