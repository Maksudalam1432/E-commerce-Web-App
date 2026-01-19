import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

export function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, addToWishlist, isInWishlist } = useCart()
  const [quantity, setQuantity] = useState(1)

  const product = products.find((p) => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-2xl mb-4">Product not found</p>
        <Link to="/products" className="text-blue-500 hover:underline">
          ← Back to Products
        </Link>
      </div>
    )
  }

  const discountedPrice = (product.price * (1 - product.discount / 100)).toFixed(2)
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    navigate('/cart')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <Link to="/products" className="text-blue-500 hover:underline mb-6 inline-block">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover"
          />
          {product.discount > 0 && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold">
              -{product.discount}%
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-400">★★★★★</span>
            <span className="font-semibold">{product.rating}</span>
            <span className="text-gray-500">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl font-bold text-gray-900">${discountedPrice}</span>
            <span className="text-2xl text-gray-500 line-through">${product.price.toFixed(2)}</span>
            <span className="text-xl font-bold text-red-500">Save ${(product.price - discountedPrice).toFixed(2)}</span>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-8 text-lg">{product.description}</p>

          {/* Stock Status */}
          <div className="mb-6 p-4 bg-green-100 rounded-lg">
            <p className="text-green-800 font-semibold">✓ In Stock (50+ available)</p>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-bold mb-2">Quantity:</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded transition"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 text-center border border-gray-300 rounded py-2"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded transition"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition text-lg"
            >
              🛒 Add to Cart
            </button>
            <button
              onClick={() => addToWishlist(product)}
              className={`px-6 py-3 rounded-lg font-bold transition text-lg ${
                inWishlist
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {inWishlist ? '❤️ Saved' : '🤍 Save'}
            </button>
          </div>

          {/* Additional Info */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <p className="text-sm"><span className="font-bold">SKU:</span> PROD-{product.id}</p>
            <p className="text-sm"><span className="font-bold">Category:</span> {product.category}</p>
            <p className="text-sm"><span className="font-bold">Shipping:</span> Free worldwide</p>
            <p className="text-sm"><span className="font-bold">Returns:</span> 30-day return policy</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16 pt-8 border-t">
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {products
            .filter((p) => p.category === product.category && p.id !== product.id)
            .slice(0, 4)
            .map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                to={`/product/${relatedProduct.id}`}
                className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden group"
              >
                <div className="h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold truncate">{relatedProduct.name}</h3>
                  <p className="text-blue-600 font-bold mt-2">
                    ${(relatedProduct.price * (1 - relatedProduct.discount / 100)).toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
