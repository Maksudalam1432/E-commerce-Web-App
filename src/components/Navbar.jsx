import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export function Navbar() {
  const { getCartCount, wishlistItems } = useCart()
  const cartCount = getCartCount()

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🛍️</span>
            <span className="text-xl font-bold text-gray-800">ShopHub</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-600 hover:text-gray-900 transition">
              Home
            </Link>
            <Link to="/products" className="text-gray-600 hover:text-gray-900 transition">
              Shop
            </Link>
            <Link to="/wishlist" className="text-gray-600 hover:text-gray-900 transition">
              Wishlist
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/wishlist" className="relative">
              <span className="text-2xl hover:scale-110 transition">❤️</span>
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative">
              <span className="text-2xl hover:scale-110 transition">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
