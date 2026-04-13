export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const WHEEL_SIZES = [12, 14, 16, 18, 20, 22]

export const WHEEL_FINISHES = [
  'Diamond Cut',
  'Deep Silver',
  'Black Diamond Cut',
  'Matte Black',
  'Gloss Black',
  'Silver',
  'Gunmetal',
  'Bronze'
]

export const WHEEL_BRANDS = ['Onyx', 'Plati', 'Neo', 'MSR', 'Focal']

export const BOLT_PATTERNS = ['4x100', '4x114.3', '5x100', '5x112', '5x114.3', '5x120']

export const PAYMENT_METHODS = [
  { id: 'cod', name: 'Cash on Delivery' },
  { id: 'card', name: 'Credit/Debit Card' },
  { id: 'upi', name: 'UPI' },
  { id: 'netbanking', name: 'Net Banking' }
]

export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
}