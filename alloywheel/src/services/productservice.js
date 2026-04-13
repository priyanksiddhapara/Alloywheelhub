import api from './api'

const productService = {
  getAllProducts: () => {
    return api.get('/products')
  },

  getProductsBySize: (size) => {
    return api.get(`/products/size/${size}`)
  },

  getProductById: (id) => {
    return api.get(`/products/${id}`)
  },

  getFeaturedProducts: () => {
    return api.get('/products/featured')
  },

  searchProducts: (query) => {
    return api.get(`/products/search?q=${query}`)
  },

  getProductsByBrand: (brand) => {
    return api.get(`/products/brand/${brand}`)
  },

  getProductsByFinish: (finish) => {
    return api.get(`/products/finish/${finish}`)
  }
}

export default productService