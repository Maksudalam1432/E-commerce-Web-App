import React from 'react'
import { useCart } from '../context/CartContext'

export function CartItem({ item }) {
  const { updateQuantity, removeFromCart, addToWishlist } = useCart()

  const handleQuantityChange = (e) => {
    updateQuantity(item.id, parseInt(e.target.value))
  }

  return (
    <div className="bg-white rounded-lg shadow p-4 flex gap-4 mb-4">
      <img
        src={item.image}
        alt={item.name}
        className="w-24 h-24 object-cover rounded"
      />

      <div className="flex-1">
        <h3 className="font-bold text-gray-900">{item.name}</h3>
        <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>

        <div className="flex items-center gap-4 mt-3">
          <select
            value={item.quantity}
            onChange={handleQuantityChange}
            className="px-3 py-1 border border-gray-300 rounded"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((qty) => (
              <option key={qty} value={qty}>
                {qty}
              </option>
            ))}
          </select>

          <button
            onClick={() => addToWishlist(item)}
            className="text-red-500 hover:text-red-700 transition"
          >
            ❤️ Wishlist
          </button>
        </div>
      </div>

      <div className="text-right">
        <p className="text-lg font-bold">${(item.price * item.quantity).toFixed(2)}</p>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-500 hover:text-red-700 transition text-sm mt-2"
        >
          Remove 🗑️
        </button>
      </div>
    </div>
  )
}
