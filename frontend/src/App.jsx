import { Toaster } from 'react-hot-toast'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { ProductProvider } from './context/ProductContext'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <ProductProvider>
            <AppRoutes />
            <Toaster
              position="top-right"
              toastOptions={{
                className: 'toast-dark',
                duration: 3000,
                style: {
                  background: '#1a1a1a',
                  color: '#f5f5f5',
                  border: '1px solid #333',
                  borderRadius: '0px',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  letterSpacing: '0.02em',
                },
                success: {
                  iconTheme: { primary: '#c9a84c', secondary: '#0a0a0a' },
                },
                error: {
                  iconTheme: { primary: '#ef4444', secondary: '#f5f5f5' },
                },
              }}
            />
          </ProductProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
