import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export function WishlistPage() {
  const { wishlistItems, removeFromWishlist, addToCart } = useCart()

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">❤️ Wishlist</h1>
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <span className="text-6xl block mb-4">🤍</span>
          <p className="text-2xl text-gray-600 mb-6">Your wishlist is empty</p>
          <Link
            to="/products"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-bold transition"
          >
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">❤️ Wishlist ({wishlistItems.length})</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlistItems.map((product) => {
          const discountedPrice = (product.price * (1 - product.discount / 100)).toFixed(2)

          return (
            <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              <div className="relative overflow-hidden bg-gray-100 h-64">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.discount > 0 && (
                  <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{product.discount}%
                  </div>
                )}
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>

                <div className="flex items-center gap-2 mt-2">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm font-semibold">{product.rating}</span>
                </div>

                <div className="flex items-center gap-2 mt-3">
                  <span className="text-lg font-bold text-gray-900">${discountedPrice}</span>
                  <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                </div>

                <div className="flex gap-2 mt-4">
                  <Link
                    to={`/product/${product.id}`}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded transition text-center font-medium text-sm"
                  >
                    View
                  </Link>
                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 rounded transition font-medium text-sm"
                  >
                    Add to Cart
                  </button>
                </div>

                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="w-full mt-2 text-red-500 hover:text-red-700 transition text-sm"
                >
                  Remove from Wishlist
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
