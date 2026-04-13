// src/utils/tokenManager.js
import axios from 'axios';

// ✅ FIXED HERE
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class TokenManager {
  constructor() {
    this.isRefreshing = false;
    this.failedQueue = [];
  }

  setTokens(accessToken, refreshToken) {
    if (accessToken) {
      localStorage.setItem('accessToken', accessToken);
    }
    if (refreshToken) {
      localStorage.setItem('refreshToken', refreshToken);
    }
  }

  getAccessToken() {
    return localStorage.getItem('accessToken');
  }

  getRefreshToken() {
    return localStorage.getItem('refreshToken');
  }

  clearTokens() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
  }

  decodeToken(token) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  isTokenExpired(token) {
    if (!token) return true;

    const decoded = this.decodeToken(token);
    if (!decoded || !decoded.exp) return true;

    const expirationTime = decoded.exp * 1000;
    return Date.now() >= expirationTime;
  }

  async refreshAccessToken() {
    const refreshToken = this.getRefreshToken();

    if (!refreshToken) return null;

    try {
      const response = await axios.post(`${API_URL}/auth/refresh-token`, {
        refreshToken
      });

      const { token, refreshToken: newRefreshToken } = response.data;

      this.setTokens(token, newRefreshToken);

      return token;
    } catch (error) {
      console.error('Refresh token error:', error);
      this.clearTokens();
      return null;
    }
  }

  processQueue(error, token = null) {
    this.failedQueue.forEach(promise => {
      if (error) {
        promise.reject(error);
      } else {
        promise.resolve(token);
      }
    });

    this.failedQueue = [];
    this.isRefreshing = false;
  }

  queueRequest(request) {
    return new Promise((resolve, reject) => {
      this.failedQueue.push({ resolve, reject });
    }).then(token => {
      request.headers.Authorization = `Bearer ${token}`;
      return axios(request);
    });
  }
}

export default new TokenManager();