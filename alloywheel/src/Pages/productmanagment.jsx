// components/admin/ProductManagement.jsx
import React, { useState, useEffect } from 'react'
import ProductForm from './ProductForm'

const ProductManagement = ({ products, setProducts }) => {
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    // Mock data - replace with actual API call
    const mockProducts = [
      { id: 1, name: 'Michelin Pilot Sport', brand: 'Michelin', price: 299.99, stock: 45, category: 'Performance' },
      { id: 2, name: 'Bridgestone Turanza', brand: 'Bridgestone', price: 259.99, stock: 32, category: 'All-Season' },
      { id: 3, name: 'Goodyear Eagle', brand: 'Goodyear', price: 279.99, stock: 28, category: 'Performance' },
    ]
    setProducts(mockProducts)
  }

  const handleAddProduct = (productData) => {
    // API call to add product
    const newProduct = {
      id: Date.now(),
      ...productData
    }
    setProducts([...products, newProduct])
    setShowForm(false)
  }

  const handleEditProduct = (productData) => {
    // API call to update product
    const updatedProducts = products.map(p => 
      p.id === editingProduct.id ? { ...p, ...productData } : p
    )
    setProducts(updatedProducts)
    setEditingProduct(null)
    setShowForm(false)
  }

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      // API call to delete product
      setProducts(products.filter(p => p.id !== productId))
    }
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="product-management">
      <div className="management-header">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button 
          className="btn-add"
          onClick={() => {
            setEditingProduct(null)
            setShowForm(true)
          }}
        >
          Add New Product
        </button>
      </div>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
          onCancel={() => {
            setShowForm(false)
            setEditingProduct(null)
          }}
        />
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.brand}</td>
              <td>${product.price}</td>
              <td>{product.stock}</td>
              <td>{product.category}</td>
              <td className="actions">
                <button 
                  className="btn-edit"
                  onClick={() => {
                    setEditingProduct(product)
                    setShowForm(true)
                  }}
                >
                  Edit
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => handleDeleteProduct(product.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductManagement