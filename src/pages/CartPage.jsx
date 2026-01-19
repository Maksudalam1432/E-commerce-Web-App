import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { CartItem, PriceSummary } from '../components'

export function CartPage() {
  const { cartItems, clearCart } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">🛒 Shopping Cart</h1>
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <span className="text-6xl block mb-4">🛍️</span>
          <p className="text-2xl text-gray-600 mb-6">Your cart is empty</p>
          <Link
            to="/products"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-bold transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">🛒 Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              You have <span className="font-bold">{cartItems.length}</span> item(s)
            </p>
            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-700 transition"
            >
              Clear Cart
            </button>
          </div>

          <div>
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <PriceSummary items={cartItems} />

          <div className="mt-6 space-y-3">
            <Link
              to="/checkout"
              className="block w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition text-center"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/products"
              className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg transition text-center"
            >
              Continue Shopping
            </Link>
          </div>

         
          
        </div>
      </div>
    </div>
  )
}
