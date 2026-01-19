import React from 'react'
import { Link } from 'react-router-dom'
import { ProductGrid } from '../components/ProductGrid'
import { categories, products } from '../data/products'

export function HomePage() {
  const featuredProducts = products.slice(0, 8)

  return (
    <main>
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to ShopHub 🛍️</h1>
          <p className="text-xl mb-8">Discover amazing products at unbeatable prices</p>
          <Link
            to="/products"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Start Shopping →
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Offers/Deals Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">🔥 Special Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-red-100 rounded-lg p-6 border-2 border-red-300">
              <p className="text-gray-700">Electronics Sale</p>
              <p className="text-2xl font-bold text-red-600">Up to 30% OFF</p>
            </div>
            <div className="bg-green-100 rounded-lg p-6 border-2 border-green-300">
              <p className="text-gray-700">Fashion Week</p>
              <p className="text-2xl font-bold text-green-600">Buy 2, Get 1 Free</p>
            </div>
            <div className="bg-blue-100 rounded-lg p-6 border-2 border-blue-300">
              <p className="text-gray-700">Free Shipping</p>
              <p className="text-2xl font-bold text-blue-600">On Orders $50+</p>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">🏷️ Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.name}`}
                className="bg-gradient-to-br from-gray-100 to-gray-200 hover:shadow-lg transition p-6 rounded-lg text-center group"
              >
                <span className="text-4xl block mb-2">{category.icon}</span>
                <p className="font-bold text-gray-800 group-hover:text-blue-600 transition">
                  {category.name}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section>
          <h2 className="text-3xl font-bold mb-6">⭐ Featured Products</h2>
          <ProductGrid products={featuredProducts} isLoading={false} />
        </section>
      </div>
    </main>
  )
}
