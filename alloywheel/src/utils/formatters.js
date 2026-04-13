export const formatPrice = (price) => {
  return `Rs. ${price.toLocaleString('en-IN')}`
}

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export const formatPhoneNumber = (phone) => {
  const cleaned = ('' + phone).replace(/\D/g, '')
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)
  if (match) {
    return '(' + match[1] + ') ' + match[2] + '-' + match[3]
  }
  return phone
}

export const formatAddress = (address) => {
  const parts = [
    address.street,
    address.city,
    address.state,
    address.pincode
  ].filter(Boolean)
  return parts.join(', ')
}

export const formatOrderId = (id) => {
  return `#${id.toString().padStart(6, '0')}`
}