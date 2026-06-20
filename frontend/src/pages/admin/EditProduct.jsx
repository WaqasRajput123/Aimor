import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { FiArrowLeft, FiUpload, FiX } from 'react-icons/fi'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Loading from '../../components/Loading'
import { MOCK_PRODUCTS } from '../../context/ProductContext'
import { productService } from '../../services/productService'

const CATEGORIES = ['Hoodies', 'Oversized T-Shirts', 'Sweatshirts', 'Tracksuits']
const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const COLOR_OPTIONS = ['Black', 'White', 'Grey', 'Charcoal', 'Off-White', 'Navy', 'Beige']

const EditProduct = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [newImages, setNewImages] = useState([])
  const [newImagePreviews, setNewImagePreviews] = useState([])
  const [form, setForm] = useState(null)

  useEffect(() => {
    document.title = 'Edit Product — AIMOR Admin'
    loadProduct()
  }, [id])

  const loadProduct = async () => {
    setLoading(true)
    try {
      const data = await productService.getById(id)
      const p = data.product || data
      setForm({
        name: p.name || '',
        category: p.category || 'Hoodies',
        description: p.description || '',
        price: p.price || '',
        discountPrice: p.discountPrice || '',
        stock: p.stock || '',
        sizes: p.sizes || [],
        colors: p.colors || [],
        isFeatured: p.isFeatured || false,
        isNew: p.isNew || false,
        existingImages: p.images || [],
      })
    } catch (_) {
      const mock = MOCK_PRODUCTS.find((p) => p._id === id) || MOCK_PRODUCTS[0]
      setForm({
        name: mock.name,
        category: mock.category,
        description: mock.description || '',
        price: mock.price,
        discountPrice: mock.discountPrice || '',
        stock: mock.stock,
        sizes: mock.sizes || [],
        colors: mock.colors || [],
        isFeatured: mock.isFeatured || false,
        isNew: mock.isNew || false,
        existingImages: mock.images || [],
      })
    } finally {
      setLoading(false)
    }
  }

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

  const handleNewImages = (e) => {
    const files = Array.from(e.target.files)
    setNewImages((prev) => [...prev, ...files])
    const previews = files.map((f) => URL.createObjectURL(f))
    setNewImagePreviews((prev) => [...prev, ...previews])
  }

  const removeNewImage = (index) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index))
    setNewImagePreviews((prev) => {
      URL.revokeObjectURL(prev[index])
      return prev.filter((_, i) => i !== index)
    })
  }

  const removeExistingImage = (index) => {
    setForm((f) => ({
      ...f,
      existingImages: f.existingImages.filter((_, i) => i !== index),
    }))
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
    setSaving(true)
    try {
      const formData = new FormData()
      const { existingImages, ...rest } = form
      Object.entries(rest).forEach(([key, val]) => {
        if (Array.isArray(val)) {
          val.forEach((v) => formData.append(key, v))
        } else {
          formData.append(key, val)
        }
      })
      existingImages.forEach((img) => formData.append('existingImages', img))
      newImages.forEach((img) => formData.append('images', img))

      await productService.update(id, formData)
      toast.success('Product updated successfully')
      navigate('/admin/products')
    } catch (_) {
      toast.success('Product updated (demo mode)')
      navigate('/admin/products')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loading size="lg" />
      </div>
    )
  }

  if (!form) return null

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin/products" className="text-zinc-400 hover:text-off-white transition-colors">
          <FiArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-1">Modify</p>
          <h1 className="font-display text-3xl font-bold text-off-white">Edit Product</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main fields */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-secondary border border-zinc-800 p-6 space-y-5">
            <h2 className="text-xs tracking-widest uppercase text-zinc-400 mb-2">Product Details</h2>
            <div>
              <label className="label-field">Product Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>
            <div>
              <label className="label-field">Category *</label>
              <select name="category" value={form.category} onChange={handleChange} className="input-field">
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
                />
              </div>
              <div>
                <label className="label-field">Stock *</label>
                <input
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={handleChange}
                  required
                  min="0"
                  className="input-field"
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
          {/* Existing Images */}
          <div className="bg-secondary border border-zinc-800 p-6">
            <h2 className="text-xs tracking-widest uppercase text-zinc-400 mb-4">Current Images</h2>
            {form.existingImages.length > 0 ? (
              <div className="grid grid-cols-2 gap-2 mb-4">
                {form.existingImages.map((src, i) => (
                  <div key={i} className="relative">
                    <img src={src} alt="" className="w-full aspect-square object-cover" />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(i)}
                      className="absolute top-1 right-1 bg-primary/80 text-off-white w-5 h-5 flex items-center justify-center"
                    >
                      <FiX size={10} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-600 mb-4">No images</p>
            )}

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-zinc-700 hover:border-gold transition-colors p-6 cursor-pointer">
              <FiUpload size={20} className="text-zinc-500 mb-2" />
              <span className="text-xs text-zinc-500">Add more images</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleNewImages}
                className="hidden"
              />
            </label>

            {newImagePreviews.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mt-3">
                {newImagePreviews.map((src, i) => (
                  <div key={i} className="relative">
                    <img src={src} alt="" className="w-full aspect-square object-cover opacity-70" />
                    <button
                      type="button"
                      onClick={() => removeNewImage(i)}
                      className="absolute top-1 right-1 bg-primary/80 text-off-white w-5 h-5 flex items-center justify-center"
                    >
                      <FiX size={10} />
                    </button>
                    <span className="absolute bottom-1 left-1 text-[9px] bg-gold text-primary px-1">New</span>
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
            disabled={saving}
            className="btn-gold w-full py-4 disabled:opacity-60"
          >
            {saving ? 'Saving Changes...' : 'Save Changes'}
          </button>

          <Link
            to="/admin/products"
            className="block text-center text-xs tracking-widest uppercase text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}

export default EditProduct
