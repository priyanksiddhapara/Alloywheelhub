import api from './api'

const authService = {
  login: (email, password) => {
    return api.post('/auth/login', { email, password })
  },

  register: (userData) => {
    return api.post('/auth/register', userData)
  },

  logout: () => {
    return api.post('/auth/logout')
  },

  getProfile: () => {
    return api.get('/auth/profile')
  },

  updateProfile: (userData) => {
    return api.put('/auth/profile', userData)
  },

  forgotPassword: (email) => {
    return api.post('/auth/forgot-password', { email })
  },

  resetPassword: (token, password) => {
    return api.post('/auth/reset-password', { token, password })
  }
}

export default authService