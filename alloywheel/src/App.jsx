import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './Components/common/Navbar';
import Footer from './Components/common/Footer';
import ProtectedRoute from './Components/ProtectedRoute';
import AdminLayout from './layouts/AdminLayout';
import Home from './Pages/Home';
import Login from './Pages/login';
import Register from './Pages/register';
import Collection from './Pages/Collection';
import ProductDetails from './Pages/productdetails';
import Cart from './Pages/cart';
import CheckoutPage from './Pages/checkoutpage';
import AdminLoginPage from './Pages/admin/AdminLoginPage';
import AdminDashboardPage from './Pages/admin/AdminDashboardPage';
import AdminProductsPage from './Pages/admin/AdminProductsPage';
import AdminUsersPage from './Pages/admin/AdminUsersPage';
import AdminOrdersPage from './Pages/admin/AdminOrdersPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: { background: '#363636', color: '#fff' },
          }}
        />

        <Routes>
          {/* Admin routes — no Navbar/Footer */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
          </Route>

          {/* Public/User routes — with Navbar/Footer */}
          <Route
            path="/*"
            element={
              <div className="d-flex flex-column min-vh-100">
                <Navbar />
                <main className="flex-grow-1">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/collections/:size" element={<Collection />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route
                      path="/checkout"
                      element={
                        <ProtectedRoute>
                          <CheckoutPage />
                        </ProtectedRoute>
                      }
                    />
                  </Routes>
                </main>
                <Footer />
              </div>
            }
          />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
