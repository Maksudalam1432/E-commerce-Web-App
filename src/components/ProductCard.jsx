import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export function ProductCard({ product }) {
  const { addToCart, addToWishlist, isInWishlist } = useCart()
  const inWishlist = isInWishlist(product.id)
  const discountedPrice = (product.price * (1 - product.discount / 100)).toFixed(2)

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden group">
      <div className="relative overflow-hidden bg-gray-100 h-64">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        {product.discount > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            -{product.discount}%
          </div>
        )}
        <button
          onClick={() => addToWishlist(product)}
          className={`absolute top-3 left-3 text-2xl transition hover:scale-125 ${
            inWishlist ? 'text-red-500' : 'text-gray-400'
          }`}
        >
          ❤️
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-yellow-400">★</span>
          <span className="text-sm font-semibold">{product.rating}</span>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <span className="text-lg font-bold text-gray-900">${discountedPrice}</span>
          <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
        </div>

        <div className="flex gap-2 mt-4">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded transition text-center font-medium"
          >
            View
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-gray-500 hover:bg-gray-700 text-white py-2 rounded transition font-medium"
          >
            Add 🛒
          </button>
        </div>
      </div>
    </div>
  )
}
