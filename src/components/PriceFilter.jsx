import React from 'react'

export function PriceFilter({ minPrice, maxPrice, onPriceChange }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <h3 className="font-bold text-lg mb-4">💰 Price Range</h3>
      <div className="space-y-4">
        <div>
          <label className="text-sm text-gray-600">Min: ${minPrice}</label>
          <input
            type="range"
            min="0"
            max="2000"
            value={minPrice}
            onChange={(e) => onPriceChange(parseInt(e.target.value), maxPrice)}
            className="w-full"
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Max: ${maxPrice}</label>
          <input
            type="range"
            min="0"
            max="2000"
            value={maxPrice}
            onChange={(e) => onPriceChange(minPrice, parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    </div>
  )
}
