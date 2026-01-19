import React from 'react'

export function SortDropdown({ sortBy, onSortChange }) {
  return (
    <div className="flex items-center gap-2">
      <label className="font-semibold">Sort by:</label>
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
      >
        <option value="featured">Featured</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Highest Rating</option>
        <option value="newest">Newest</option>
      </select>
    </div>
  )
}
