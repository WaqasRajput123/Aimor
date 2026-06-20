import { Navigate, Route, Routes } from 'react-router-dom'
import AdminRoute from '../components/AdminRoute'
import PrivateRoute from '../components/PrivateRoute'
import AdminLayout from '../layouts/AdminLayout'
import MainLayout from '../layouts/MainLayout'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Orders from '../pages/Orders'
import ProductDetails from '../pages/ProductDetails'
import Profile from '../pages/Profile'
import Register from '../pages/Register'
import Shop from '../pages/Shop'
import AddProduct from '../pages/admin/AddProduct'
import Dashboard from '../pages/admin/Dashboard'
import EditProduct from '../pages/admin/EditProduct'
import AdminOrders from '../pages/admin/Orders'
import AdminProducts from '../pages/admin/Products'
import Users from '../pages/admin/Users'

const AppRoutes = () => {
  return (
    <Routes>
      {/* ── Public routes (MainLayout) ── */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* ── Protected user routes ── */}
        <Route
          path="checkout"
          element={
            <PrivateRoute>
              <Checkout />
            </PrivateRoute>
          }
        />
        <Route
          path="profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route
          path="orders"
          element={
            <PrivateRoute>
              <Orders />
            </PrivateRoute>
          }
        />
      </Route>

      {/* ── Admin routes (AdminLayout) ── */}
      <Route
        path="admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/add" element={<AddProduct />} />
        <Route path="products/edit/:id" element={<EditProduct />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="users" element={<Users />} />
      </Route>

      {/* ── Catch-all ── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
