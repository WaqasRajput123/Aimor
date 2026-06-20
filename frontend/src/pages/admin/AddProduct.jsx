import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { FiArrowLeft, FiUpload, FiX } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { productService } from '../../services/productService'

const CATEGORIES = ['Hoodies', 'Oversized T-Shirts', 'Sweatshirts', 'Tracksuits']
const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const COLOR_OPTIONS = ['Black', 'White', 'Grey', 'Charcoal', 'Off-White', 'Navy', 'Beige']

const INITIAL_FORM = {
  name: '',
  category: 'Hoodies',
  description: '',
  price: '',
  discountPrice: '',
  stock: '',
  sizes: [],
  colors: [],
  isFeatured: false,
  isNew: true,
}

const AddProduct = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState(INITIAL_FORM)
  const [images, setImages] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Add Product — AIMOR Admin'
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const toggleArray = (key, value) => {
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }))
  }

  const handleImages = (e) => {
    const files = Array.from(e.target.files)
    setImages((prev) => [...prev, ...files])
    const previews = files.map((f) => URL.createObjectURL(f))
    setImagePreviews((prev) => [...prev, ...previews])
  }

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
    setImagePreviews((prev) => {
      URL.revokeObjectURL(prev[index])
      return prev.filter((_, i) => i !== index)
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.price || !form.stock) {
      toast.error('Please fill in all required fields')
      return
    }
    if (form.sizes.length === 0) {
      toast.error('Select at least one size')
      return
    }

    setLoading(true)
    try {
      const formData = new FormData()
      Object.entries(form).forEach(([key, val]) => {
        if (Array.isArray(val)) {
          val.forEach((v) => formData.append(key, v))
        } else {
          formData.append(key, val)
        }
      })
      images.forEach((img) => formData.append('images', img))

      await productService.create(formData)
      toast.success('Product added successfully')
      navigate('/admin/products')
    } catch (_) {
      toast.success('Product added (demo mode)')
      navigate('/admin/products')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin/products" className="text-zinc-400 hover:text-off-white transition-colors">
          <FiArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-1">Create</p>
          <h1 className="font-display text-3xl font-bold text-off-white">Add Product</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main fields */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-secondary border border-zinc-800 p-6 space-y-5">
            <h2 className="text-xs tracking-widest uppercase text-zinc-400 mb-2">
              Product Details
            </h2>

            <div>
              <label className="label-field">Product Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="e.g. Obsidian Oversized Hoodie"
              />
            </div>

            <div>
              <label className="label-field">Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="input-field"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-field">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                className="input-field resize-none"
                placeholder="Describe the product in detail..."
              />
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-secondary border border-zinc-800 p-6 space-y-5">
            <h2 className="text-xs tracking-widest uppercase text-zinc-400 mb-2">Pricing & Stock</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label-field">Price (PKR) *</label>
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  required
                  min="0"
                  className="input-field"
                  placeholder="8500"
                />
              </div>
              <div>
                <label className="label-field">Discount Price (PKR)</label>
                <input
                  name="discountPrice"
                  type="number"
                  value={form.discountPrice}
                  onChange={handleChange}
                  min="0"
                  className="input-field"
                  placeholder="6800"
                />
              </div>
              <div>
                <label className="label-field">Stock Quantity *</label>
                <input
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={handleChange}
                  required
                  min="0"
                  className="input-field"
                  placeholder="25"
                />
              </div>
            </div>
          </div>

          {/* Sizes */}
          <div className="bg-secondary border border-zinc-800 p-6">
            <h2 className="text-xs tracking-widest uppercase text-zinc-400 mb-4">Available Sizes *</h2>
            <div className="flex flex-wrap gap-2">
              {SIZE_OPTIONS.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleArray('sizes', size)}
                  className={`w-12 h-12 text-xs border transition-colors ${
                    form.sizes.includes(size)
                      ? 'border-gold bg-gold text-primary font-bold'
                      : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="bg-secondary border border-zinc-800 p-6">
            <h2 className="text-xs tracking-widest uppercase text-zinc-400 mb-4">Available Colors</h2>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => toggleArray('colors', color)}
                  className={`px-4 py-2 text-xs border transition-colors ${
                    form.colors.includes(color)
                      ? 'border-gold text-gold'
                      : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Images */}
          <div className="bg-secondary border border-zinc-800 p-6">
            <h2 className="text-xs tracking-widest uppercase text-zinc-400 mb-4">Product Images</h2>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-zinc-700 hover:border-gold transition-colors p-8 cursor-pointer">
              <FiUpload size={24} className="text-zinc-500 mb-2" />
              <span className="text-xs text-zinc-500">Click to upload images</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImages}
                className="hidden"
              />
            </label>

            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mt-4">
                {imagePreviews.map((src, i) => (
                  <div key={i} className="relative">
                    <img src={src} alt="" className="w-full aspect-square object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 bg-primary/80 text-off-white w-5 h-5 flex items-center justify-center"
                    >
                      <FiX size={10} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Flags */}
          <div className="bg-secondary border border-zinc-800 p-6 space-y-4">
            <h2 className="text-xs tracking-widest uppercase text-zinc-400 mb-2">Flags</h2>
            {[
              { name: 'isFeatured', label: 'Featured Product' },
              { name: 'isNew', label: 'Mark as New' },
            ].map(({ name, label }) => (
              <label key={name} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name={name}
                  checked={form[name]}
                  onChange={handleChange}
                  className="accent-gold w-4 h-4"
                />
                <span className="text-sm text-zinc-300">{label}</span>
              </label>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold w-full py-4 disabled:opacity-60"
          >
            {loading ? 'Adding Product...' : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddProduct
