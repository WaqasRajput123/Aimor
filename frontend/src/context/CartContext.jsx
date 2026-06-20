import { createContext, useCallback, useEffect, useReducer } from 'react'
import toast from 'react-hot-toast'

export const CartContext = createContext(null)

const STORAGE_KEY = 'aimor_cart'

const initialState = {
  items: [],
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'LOAD': {
      return { ...state, items: action.payload }
    }
    case 'ADD': {
      const { product, quantity, size, color } = action.payload
      const existing = state.items.find(
        (i) => i.product._id === product._id && i.size === size && i.color === color
      )
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product._id === product._id && i.size === size && i.color === color
              ? { ...i, quantity: i.quantity + quantity }
              : i
          ),
        }
      }
      return {
        ...state,
        items: [...state.items, { product, quantity, size, color }],
      }
    }
    case 'REMOVE': {
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.product._id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color)
        ),
      }
    }
    case 'UPDATE_QTY': {
      return {
        ...state,
        items: state.items.map((i) =>
          i.product._id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      }
    }
    case 'CLEAR': {
      return { ...state, items: [] }
    }
    default:
      return state
  }
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        dispatch({ type: 'LOAD', payload: JSON.parse(stored) })
      }
    } catch (_) {}
  }, [])

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
  }, [state.items])

  const addToCart = useCallback((product, quantity = 1, size, color) => {
    dispatch({ type: 'ADD', payload: { product, quantity, size, color } })
    toast.success(`${product.name} added to cart`)
  }, [])

  const removeFromCart = useCallback((id, size, color) => {
    dispatch({ type: 'REMOVE', payload: { id, size, color } })
    toast.success('Item removed from cart')
  }, [])

  const updateQuantity = useCallback((id, size, color, quantity) => {
    if (quantity < 1) return
    dispatch({ type: 'UPDATE_QTY', payload: { id, size, color, quantity } })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const cartCount = state.items.reduce((sum, i) => sum + i.quantity, 0)

  const cartTotal = state.items.reduce(
    (sum, i) => sum + (i.product.discountPrice || i.product.price) * i.quantity,
    0
  )

  const cartSubtotal = state.items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        cartCount,
        cartTotal,
        cartSubtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
