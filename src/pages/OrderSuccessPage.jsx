import React from 'react'
import { Link } from 'react-router-dom'

export function OrderSuccessPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-lg p-12 text-center max-w-md mx-auto">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-4xl font-bold mb-4 text-green-600">Order Placed!</h1>
        <p className="text-gray-600 mb-2">Thank you for your purchase</p>
        <p className="text-gray-600 mb-8">Your order has been confirmed and is being processed.</p>

        <div className="bg-blue-50 rounded-lg p-6 mb-8 text-left">
          <h3 className="font-bold mb-4">📋 Order Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Order Number:</span>
              <span className="font-bold">#SH-{Math.floor(Math.random() * 900000) + 100000}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Delivery:</span>
              <span className="font-bold">5-7 Business Days</span>
            </div>
            <div className="flex justify-between">
              <span>Tracking:</span>
              <span className="font-bold text-blue-600">Available in 24 hours</span>
            </div>
          </div>
        </div>
        <p className="text-gray-600 mb-6">
          A confirmation email has been sent to your registered email address.
        </p>

        <div className="space-y-3">
          <Link
            to="/products"
            className="block w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
