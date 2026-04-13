// E:\ALLoy\Backend\scripts\uploadWheelsData.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

// Import Product model
const Product = require('../models/Product');

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/alloy_wheels_db';

// Wheels Data
const wheelsData = [
  // ========== 12 INCH WHEELS ==========
  {
    name: "Onyx 12 inch Dual Spoke Diamond Cut",
    size: "12\"",
    price: 20500,
    originalPrice: 22500,
    brand: "Onyx",
    category: "alloy",
    description: "Premium quality dual spoke design with diamond cut finish for enhanced performance and style.",
    stock: 50,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver/Black",
      boltPattern: "4x100",
      offset: "35",
      weight: "6.5 kg"
    },
    images: [
      { url: "/images/onyx14.png", publicId: "onyx12_1" }
    ]
  },
  {
    name: "Onyx 12 inch Dual 5 Spoke Deep Silver",
    size: "12\"",
    price: 20500,
    originalPrice: 22500,
    brand: "Onyx",
    category: "alloy",
    description: "Elegant deep silver finish with dual 5 spoke design for a premium look.",
    stock: 45,
    isAvailable: true,
    featured: false,
    specifications: {
      finish: "Deep Silver",
      material: "Aluminum Alloy",
      color: "Silver",
      boltPattern: "4x100",
      offset: "35",
      weight: "6.3 kg"
    },
    images: [{ url: "/images/onyx14.png", publicId: "onyx12_2" }]
  },
  {
    name: "Onyx 12 inch Black Diamond Cut",
    size: "12\"",
    price: 17299,
    originalPrice: 19999,
    brand: "Onyx",
    category: "alloy",
    description: "Stunning black diamond cut finish for a sporty and aggressive look.",
    stock: 60,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Black Diamond Cut",
      material: "Aluminum Alloy",
      color: "Black/Silver",
      boltPattern: "4x100",
      offset: "35",
      weight: "6.2 kg"
    },
    images: [{ url: "/images/onyx14.png", publicId: "onyx12_3" }]
  },
  {
    name: "Onyx 12 inch Multi-Spoke Matte Black",
    size: "12\"",
    price: 18999,
    originalPrice: 20999,
    brand: "Onyx",
    category: "alloy",
    description: "Multi-spoke design with matte black finish for a stealthy appearance.",
    stock: 40,
    isAvailable: true,
    featured: false,
    specifications: {
      finish: "Matte Black",
      material: "Aluminum Alloy",
      color: "Black",
      boltPattern: "4x100",
      offset: "38",
      weight: "6.4 kg"
    },
    images: [{ url: "/images/onyx14.png", publicId: "onyx12_4" }]
  },

  // ========== 14 INCH WHEELS ==========
  {
    name: "Onyx 14 inch Diamond Cut",
    size: "14\"",
    price: 22500,
    originalPrice: 24500,
    brand: "Onyx",
    category: "alloy",
    description: "Classic diamond cut finish for superior style and performance.",
    stock: 55,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver/Black",
      boltPattern: "4x100",
      offset: "38",
      weight: "7.2 kg"
    },
    images: [{ url: "/images/onyx14.png", publicId: "onyx14_1" }]
  },
  {
    name: "Onyx 14 inch Dual Spoke Silver",
    size: "14\"",
    price: 23500,
    originalPrice: 25500,
    brand: "Onyx",
    category: "alloy",
    description: "Dual spoke design with premium silver finish for enhanced aesthetics.",
    stock: 50,
    isAvailable: true,
    featured: false,
    specifications: {
      finish: "Deep Silver",
      material: "Aluminum Alloy",
      color: "Silver",
      boltPattern: "4x100",
      offset: "38",
      weight: "7.0 kg"
    },
    images: [{ url: "/images/onyx14.png", publicId: "onyx14_2" }]
  },
  {
    name: "Diamond 14 inch Alloy Wheel",
    size: "14\"",
    price: 25000,
    originalPrice: 27500,
    brand: "Diamond",
    category: "alloy",
    description: "Premium diamond alloy wheel with exceptional strength and style.",
    stock: 35,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver",
      boltPattern: "4x100",
      offset: "40",
      weight: "7.5 kg"
    },
    images: [{ url: "/images/diamond14.png", publicId: "diamond14_1" }]
  },
  {
    name: "Onyx 14 inch Black Edition",
    size: "14\"",
    price: 24500,
    originalPrice: 26500,
    brand: "Onyx",
    category: "alloy",
    description: "Black edition alloy wheels for a bold and aggressive look.",
    stock: 45,
    isAvailable: true,
    featured: false,
    specifications: {
      finish: "Matte Black",
      material: "Aluminum Alloy",
      color: "Black",
      boltPattern: "4x100",
      offset: "38",
      weight: "7.1 kg"
    },
    images: [{ url: "/images/onyx14.png", publicId: "onyx14_3" }]
  },

  // ========== 16 INCH WHEELS ==========
  {
    name: "Onyx 16 inch Dual Spoke",
    size: "16\"",
    price: 28500,
    originalPrice: 31500,
    brand: "Onyx",
    category: "alloy",
    description: "Dual spoke design with diamond cut finish for enhanced performance.",
    stock: 40,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver/Black",
      boltPattern: "5x114.3",
      offset: "42",
      weight: "8.5 kg"
    },
    images: [{ url: "/images/onyx16.png", publicId: "onyx16_1" }]
  },
  {
    name: "Onyx 16 inch Deep Silver",
    size: "16\"",
    price: 27500,
    originalPrice: 29500,
    brand: "Onyx",
    category: "alloy",
    description: "Deep silver finish with modern spoke design for a premium look.",
    stock: 38,
    isAvailable: true,
    featured: false,
    specifications: {
      finish: "Deep Silver",
      material: "Aluminum Alloy",
      color: "Silver",
      boltPattern: "5x114.3",
      offset: "42",
      weight: "8.3 kg"
    },
    images: [{ url: "/images/onyx16.png", publicId: "onyx16_2" }]
  },
  {
    name: "Onyx 16 inch Copper Edition",
    size: "16\"",
    price: 29999,
    originalPrice: 32999,
    brand: "Onyx",
    category: "alloy",
    description: "Unique copper finish for a distinctive and eye-catching appearance.",
    stock: 25,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Copper",
      material: "Aluminum Alloy",
      color: "Copper",
      boltPattern: "5x114.3",
      offset: "40",
      weight: "8.7 kg"
    },
    images: [{ url: "/images/onyx copper.png", publicId: "onyx16_3" }]
  },
  {
    name: "Onyx 16 inch Matte Black",
    size: "16\"",
    price: 26500,
    originalPrice: 28500,
    brand: "Onyx",
    category: "alloy",
    description: "Sleek matte black finish for a sporty and modern look.",
    stock: 42,
    isAvailable: true,
    featured: false,
    specifications: {
      finish: "Matte Black",
      material: "Aluminum Alloy",
      color: "Black",
      boltPattern: "5x114.3",
      offset: "42",
      weight: "8.4 kg"
    },
    images: [{ url: "/images/onyx16.png", publicId: "onyx16_4" }]
  },

  // ========== 18 INCH WHEELS ==========
  {
    name: "Onyx 18 inch Dual Spoke",
    size: "18\"",
    price: 32500,
    originalPrice: 35500,
    brand: "Onyx",
    category: "alloy",
    description: "Premium dual spoke design with diamond cut finish for 18 inch wheels.",
    stock: 35,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver/Black",
      boltPattern: "5x114.3",
      offset: "45",
      weight: "9.5 kg"
    },
    images: [{ url: "/images/onyx18.png", publicId: "onyx18_1" }]
  },
  {
    name: "Onyx 18 inch Deep Silver",
    size: "18\"",
    price: 31500,
    originalPrice: 33500,
    brand: "Onyx",
    category: "alloy",
    description: "Elegant deep silver finish for a sophisticated appearance.",
    stock: 32,
    isAvailable: true,
    featured: false,
    specifications: {
      finish: "Deep Silver",
      material: "Aluminum Alloy",
      color: "Silver",
      boltPattern: "5x114.3",
      offset: "45",
      weight: "9.3 kg"
    },
    images: [{ url: "/images/onyx18.png", publicId: "onyx18_2" }]
  },
  {
    name: "Mercedes Style 18 inch",
    size: "18\"",
    price: 35999,
    originalPrice: 38999,
    brand: "Mercedes",
    category: "alloy",
    description: "Mercedes-inspired design with premium diamond cut finish.",
    stock: 20,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver/Black",
      boltPattern: "5x112",
      offset: "48",
      weight: "9.8 kg"
    },
    images: [{ url: "/images/merc18.png", publicId: "merc18_1" }]
  },
  {
    name: "Onyx 18 inch Black Diamond Cut",
    size: "18\"",
    price: 34999,
    originalPrice: 37999,
    brand: "Onyx",
    category: "alloy",
    description: "Black diamond cut finish for a bold and aggressive stance.",
    stock: 28,
    isAvailable: true,
    featured: false,
    specifications: {
      finish: "Black Diamond Cut",
      material: "Aluminum Alloy",
      color: "Black/Silver",
      boltPattern: "5x114.3",
      offset: "45",
      weight: "9.6 kg"
    },
    images: [{ url: "/images/onyx18.png", publicId: "onyx18_3" }]
  },

  // ========== 20 INCH WHEELS ==========
  {
    name: "Onyx 20 inch Dual Spoke",
    size: "20\"",
    price: 42500,
    originalPrice: 45500,
    brand: "Onyx",
    category: "alloy",
    description: "Premium 20 inch alloy wheels with dual spoke diamond cut design.",
    stock: 25,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver/Black",
      boltPattern: "5x120",
      offset: "50",
      weight: "11.5 kg"
    },
    images: [{ url: "/images/onyx20.png", publicId: "onyx20_1" }]
  },
  {
    name: "Onyx 20 inch Deep Silver",
    size: "20\"",
    price: 41500,
    originalPrice: 43500,
    brand: "Onyx",
    category: "alloy",
    description: "Deep silver finish for a premium and luxurious appearance.",
    stock: 22,
    isAvailable: true,
    featured: false,
    specifications: {
      finish: "Deep Silver",
      material: "Aluminum Alloy",
      color: "Silver",
      boltPattern: "5x120",
      offset: "50",
      weight: "11.3 kg"
    },
    images: [{ url: "/images/onyx20.png", publicId: "onyx20_2" }]
  },
  {
    name: "Onyx 20 inch Matte Black",
    size: "20\"",
    price: 43500,
    originalPrice: 46500,
    brand: "Onyx",
    category: "alloy",
    description: "Sporty matte black finish for a commanding road presence.",
    stock: 20,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Matte Black",
      material: "Aluminum Alloy",
      color: "Black",
      boltPattern: "5x120",
      offset: "50",
      weight: "11.7 kg"
    },
    images: [{ url: "/images/onyx20.png", publicId: "onyx20_3" }]
  },
  {
    name: "ProRace 20 inch Racing Wheel",
    size: "20\"",
    price: 45999,
    originalPrice: 49999,
    brand: "ProRace",
    category: "alloy",
    description: "High-performance racing wheels for ultimate driving experience.",
    stock: 15,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Gloss Black",
      material: "Forged Aluminum",
      color: "Black",
      boltPattern: "5x120",
      offset: "45",
      weight: "10.5 kg"
    },
    images: [{ url: "/images/prorace.png", publicId: "prorace20_1" }]
  },

  // ========== DUAL FINISH WHEELS ==========
  {
    name: "Onyx Dual 5 Spoke Diamond Cut",
    size: "14\"",
    price: 28999,
    originalPrice: 31999,
    brand: "Onyx",
    category: "alloy",
    description: "Dual 5 spoke design with stunning diamond cut finish.",
    stock: 30,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver/Black",
      boltPattern: "4x100",
      offset: "38",
      weight: "7.3 kg"
    },
    images: [{ url: "/images/onyxDual.png", publicId: "onyxdual14_1" }]
  },
  {
    name: "Onyx Dual Diamond Cut Multi-Spoke",
    size: "16\"",
    price: 32999,
    originalPrice: 35999,
    brand: "Onyx",
    category: "alloy",
    description: "Multi-spoke design with premium diamond cut finish.",
    stock: 28,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver/Black",
      boltPattern: "5x114.3",
      offset: "42",
      weight: "8.8 kg"
    },
    images: [{ url: "/images/onyxDualdiamondcutmulti.png", publicId: "onyxdual16_1" }]
  },
  {
    name: "Onyx Dual Diamond Cut 2.0",
    size: "18\"",
    price: 37999,
    originalPrice: 40999,
    brand: "Onyx",
    category: "alloy",
    description: "Advanced dual diamond cut design for superior aesthetics.",
    stock: 25,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Diamond Cut",
      material: "Aluminum Alloy",
      color: "Silver/Black",
      boltPattern: "5x114.3",
      offset: "45",
      weight: "9.7 kg"
    },
    images: [{ url: "/images/onyxDualdiamondcut2.png", publicId: "onyxdual18_1" }]
  },
  {
    name: "Onyx Dual 5 Spoke Black",
    size: "20\"",
    price: 44999,
    originalPrice: 47999,
    brand: "Onyx",
    category: "alloy",
    description: "Bold black diamond cut finish on dual 5 spoke design.",
    stock: 20,
    isAvailable: true,
    featured: true,
    specifications: {
      finish: "Black Diamond Cut",
      material: "Aluminum Alloy",
      color: "Black/Silver",
      boltPattern: "5x120",
      offset: "50",
      weight: "11.8 kg"
    },
    images: [{ url: "/images/onyxDual5.png", publicId: "onyxdual20_1" }]
  }
];

// Add ratings and reviews data
const addRatingsAndReviews = (products) => {
  return products.map((product, index) => ({
    ...product,
    ratings: 4 + Math.random() * 1,
    numReviews: Math.floor(Math.random() * 200) + 50,
    createdAt: new Date(),
    updatedAt: new Date()
  }));
};

// Upload data to MongoDB
const uploadWheelsData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Add additional fields to products
    const productsWithData = addRatingsAndReviews(wheelsData);

    // Insert new products
    const insertedProducts = await Product.insertMany(productsWithData);
    console.log(`✅ Inserted ${insertedProducts.length} products`);

    // Statistics
    console.log('\n' + '='.repeat(60));
    console.log('📊 UPLOAD SUMMARY');
    console.log('='.repeat(60));
    
    // Count by size
    const sizeStats = {};
    insertedProducts.forEach(p => {
      sizeStats[p.size] = (sizeStats[p.size] || 0) + 1;
    });
    
    console.log('\n📦 Products by Size:');
    Object.entries(sizeStats).forEach(([size, count]) => {
      console.log(`   ${size}: ${count} products`);
    });
    
    // Count by brand
    const brandStats = {};
    insertedProducts.forEach(p => {
      brandStats[p.brand] = (brandStats[p.brand] || 0) + 1;
    });
    
    console.log('\n🏷️  Products by Brand:');
    Object.entries(brandStats).forEach(([brand, count]) => {
      console.log(`   ${brand}: ${count} products`);
    });
    
    // Price range
    const prices = insertedProducts.map(p => p.price);
    console.log('\n💰 Price Range:');
    console.log(`   Min: ₹${Math.min(...prices).toLocaleString()}`);
    console.log(`   Max: ₹${Math.max(...prices).toLocaleString()}`);
    console.log(`   Average: ₹${(prices.reduce((a, b) => a + b, 0) / prices.length).toLocaleString()}`);
    
    console.log('\n' + '='.repeat(60));
    console.log('🎉 DATA UPLOAD COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(60));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error uploading data:', error.message);
    if (error.errors) {
      console.error('Validation Errors:');
      Object.keys(error.errors).forEach(key => {
        console.error(`   - ${key}: ${error.errors[key].message}`);
      });
    }
    process.exit(1);
  }
};

// Run the upload function
uploadWheelsData();