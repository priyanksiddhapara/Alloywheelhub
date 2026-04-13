export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/
  return re.test(phone)
}

export const validatePincode = (pincode) => {
  const re = /^[0-9]{6}$/
  return re.test(pincode)
}

export const validatePassword = (password) => {
  return password.length >= 6
}

export const validateName = (name) => {
  return name.trim().length >= 2
}

export const validatePrice = (price) => {
  return !isNaN(price) && price > 0
}

export const validateQuantity = (quantity) => {
  return Number.isInteger(quantity) && quantity > 0
}