import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useApp();
  const shipping = cartTotal > 100 ? 0 : 15;
  const tax = cartTotal * 0.08;
  const finalTotal = cartTotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="bg-gray-100 h-24 w-24 rounded-full flex items-center justify-center mx-auto mb-6">
           <svg className="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Your cart is empty</h2>
        <p className="text-gray-500 mt-2">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/products" 
          className="mt-8 inline-block bg-indigo-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-indigo-200 transition-all active:scale-95"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-10">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Item List */}
        <div className="lg:col-span-8 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6">
              <div className="h-32 w-32 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <Link to={`/product/${item.id}`} className="text-lg font-bold text-gray-900 hover:text-indigo-600 transition-colors">
                  {item.name}
                </Link>
                <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                <p className="text-indigo-600 font-bold mt-2">${item.price.toFixed(2)}</p>
              </div>
              
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-10">
                <button 
                  onClick={() => updateQuantity(item.id, -1)}
                  className="px-3 hover:bg-gray-100 h-full font-bold"
                >
                  -
                </button>
                <span className="px-4 font-bold text-sm">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, 1)}
                  className="px-3 hover:bg-gray-100 h-full font-bold"
                >
                  +
                </button>
              </div>

              <div className="text-right sm:min-w-[100px]">
                <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-sm font-semibold hover:underline mt-1"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-medium">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (8%)</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-extrabold text-indigo-600">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
            <Link 
              to="/checkout" 
              className="block w-full text-center bg-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-indigo-200 transition-all active:scale-95"
            >
              Checkout Now
            </Link>
            <p className="text-center text-xs text-gray-400 mt-4">
              Taxes and shipping calculated at checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
