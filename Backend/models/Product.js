// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a product name'],
    trim: true,
  },
  brand: {
    type: String,
    required: [true, 'Please add a brand'],
  },
  size: {
    type: String,
    required: [true, 'Please add wheel size'],
    enum: ['12"', '14"', '16"', '18"', '20"'],
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: 0,
  },
  originalPrice: {
    type: Number,
    min: 0,
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  specifications: {
    type: Map,
    of: String,
  },
  images: [{
    url: String,
    publicId: String,
  }],
  stock: {
    type: Number,
    required: [true, 'Please add stock quantity'],
    min: 0,
    default: 0,
  },
  category: {
    type: String,
    required: true,
    enum: ['alloy', 'steel', 'accessories'],
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  ratings: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for search
productSchema.index({ name: 'text', description: 'text', brand: 'text' });

module.exports = mongoose.model('Product', productSchema);