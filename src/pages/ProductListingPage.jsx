import React, { useState, useMemo } from 'react'
import { SearchBar, CategoryFilter, PriceFilter, SortDropdown, ProductGrid } from '../components'
import { products } from '../data/products'

export function ProductListingPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(2000)
  const [sortBy, setSortBy] = useState('featured')

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      const matchesPrice = product.price >= minPrice && product.price <= maxPrice
      return matchesSearch && matchesCategory && matchesPrice
    })

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        filtered.sort((a, b) => b.id - a.id)
        break
      default:
        break
    }

    return filtered
  }, [searchTerm, selectedCategory, minPrice, maxPrice, sortBy])

  const handlePriceChange = (min, max) => {
    setMinPrice(min)
    setMaxPrice(max)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">🛍️ Shop</h1>

      <div className="mb-8">
        <SearchBar onSearch={setSearchTerm} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="md:col-span-1">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          <PriceFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            onPriceChange={handlePriceChange}
          />
        </div>

        {/* Products */}
        <div className="md:col-span-3">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-gray-600">
              Showing <span className="font-bold">{filteredProducts.length}</span> products
            </p>
            <SortDropdown sortBy={sortBy} onSortChange={setSortBy} />
          </div>

          <ProductGrid products={filteredProducts} isLoading={false} />
        </div>
      </div>
    </div>
  )
}
