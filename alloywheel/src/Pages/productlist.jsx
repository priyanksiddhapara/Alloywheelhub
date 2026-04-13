import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { wheelsData } from '../data/wheelsdata'

const ProductList = () => {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [sortBy, setSortBy] = useState('featured')

  useEffect(() => {
    let filtered = [...wheelsData]
    
    // Apply search filter
    const search = searchParams.get('search')
    if (search) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Apply sorting
    switch(sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        // featured - keep original order
        break
    }

    setProducts(filtered)
  }, [searchParams, sortBy])

  return (
    <div className="product-list-page">
      <div className="container">
        <div className="list-header">
          <h1>All Products</h1>
          <div className="sort-controls">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        <div className="products-grid">
          {products.map(product => (
            <div key={product._id} className="product-card">
              <div className="product-image">
                {product.soldOut && <span className="sold-out-badge">Sold Out</span>}
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">Rs. {product.price.toLocaleString()}</p>
                <Link to={`/product/${product._id}`} className="btn btn-outline">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductList