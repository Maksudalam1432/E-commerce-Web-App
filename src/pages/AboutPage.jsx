import React from 'react'
import { Link } from 'react-router-dom'

export function AboutPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">About ShopHub 🛍️</h1>
        <p className="text-xl text-gray-600">Your trusted online shopping destination</p>
      </div>

      {/* Story Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4">
            ShopHub was founded in 2020 with a simple mission: to make online shopping accessible,
            affordable, and enjoyable for everyone. What started as a small startup has grown into
            a thriving e-commerce platform serving thousands of customers worldwide.
          </p>
          <p className="text-gray-700 mb-4">
            We believe in providing quality products at competitive prices without compromising on
            customer service. Our team works tirelessly to ensure every customer has the best
            shopping experience possible.
          </p>
          <p className="text-gray-700">
            Today, ShopHub offers a wide range of products across multiple categories including
            Electronics, Fashion, Home, and Sports. We continue to innovate and expand our offerings
            to meet the evolving needs of our customers.
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg p-8 flex items-center justify-center">
          <div className="text-center">
            <span className="text-6xl block mb-4">🎯</span>
            <p className="text-lg font-semibold text-gray-800">Building Trust Through Quality</p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <span className="text-4xl block mb-3">✨</span>
            <h3 className="text-xl font-bold mb-2">Quality</h3>
            <p className="text-gray-600">
              We curate products from trusted brands and suppliers to ensure the highest quality
              standards.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <span className="text-4xl block mb-3">💰</span>
            <h3 className="text-xl font-bold mb-2">Affordability</h3>
            <p className="text-gray-600">
              Our competitive pricing and regular discounts make quality products accessible to
              everyone.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <span className="text-4xl block mb-3">🤝</span>
            <h3 className="text-xl font-bold mb-2">Customer First</h3>
            <p className="text-gray-600">
              Your satisfaction is our priority. We provide 24/7 support and hassle-free returns.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-12 mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">By The Numbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-4xl font-bold">50K+</p>
            <p className="text-lg">Products</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold">100K+</p>
            <p className="text-lg">Happy Customers</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold">150+</p>
            <p className="text-lg">Countries</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold">24/7</p>
            <p className="text-lg">Support</p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { name: 'John Doe', role: 'CEO & Founder', emoji: '👔' },
            { name: 'Sarah Smith', role: 'Head of Operations', emoji: '👩‍💼' },
            { name: 'Mike Johnson', role: 'Tech Lead', emoji: '👨‍💻' },
            { name: 'Emma Wilson', role: 'Customer Support', emoji: '👩‍🦰' },
          ].map((member, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-5xl mb-3">{member.emoji}</p>
              <h3 className="font-bold text-lg">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-gray-50 rounded-lg p-12">
        <h2 className="text-2xl font-bold mb-4">Ready to Shop?</h2>
        <p className="text-gray-600 mb-6">
          Join thousands of satisfied customers and discover amazing products today!
        </p>
        <Link
          to="/products"
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-bold transition"
        >
          Start Shopping →
        </Link>
      </div>
    </main>
  )
}
