import React, { useState } from 'react'

export function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('')

  const handleChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearch(value)
  }

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="🔍 Search products..."
        value={searchTerm}
        onChange={handleChange}
        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
      />
    </div>
  )
}
