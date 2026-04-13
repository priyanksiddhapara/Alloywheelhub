import { useState, useEffect } from 'react'
import productService from '../services/productservice'

export const useProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await productService.getAllProducts()
      setProducts(response.data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getProductsBySize = async (size) => {
    try {
      setLoading(true)
      const response = await productService.getProductsBySize(size)
      return response.data
    } catch (err) {
      setError(err.message)
      return []
    } finally {
      setLoading(false)
    }
  }

  const getProductById = async (id) => {
    try {
      setLoading(true)
      const response = await productService.getProductById(id)
      return response.data
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setLoading(false)
    }
  }

  return {
    products,
    loading,
    error,
    getProductsBySize,
    getProductById
  }
}