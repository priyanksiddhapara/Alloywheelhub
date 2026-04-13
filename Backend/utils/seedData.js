// utils/seedData.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config({ path: './.env' });

const products = [
  {
    name: 'Premium Alloy Wheel 12"',
    brand: 'AlloyMaster',
    size: '12"',
    price: 24999,
    originalPrice: 29999,
    description: 'High-quality premium alloy wheel for compact cars. Lightweight design improves fuel efficiency.',
    category: 'alloy',
    stock: 50,
    isAvailable: true,
    featured: true,
    specifications: {
      material: 'Aluminum Alloy',
      weight: '8.5 kg',
      finish: 'Diamond Cut',
      boltPattern: '4x100',
    },
  },
  {
    name: 'Sport Edition Alloy Wheel 14"',
    brand: 'SportWheel',
    size: '14"',
    price: 28999,
    originalPrice: 34999,
    description: 'Sporty design alloy wheels for enhanced performance and style.',
    category: 'alloy',
    stock: 35,
    isAvailable: true,
    featured: true,
  },
  {
    name: 'Luxury Alloy Wheel 16"',
    brand: 'LuxuryRide',
    size: '16"',
    price: 32999,
    originalPrice: 39999,
    description: 'Premium luxury alloy wheels with elegant design.',
    category: 'alloy',
    stock: 25,
    isAvailable: true,
    featured: true,
  },
  {
    name: 'Performance Alloy Wheel 18"',
    brand: 'SpeedMaster',
    size: '18"',
    price: 39999,
    originalPrice: 45999,
    description: 'High-performance alloy wheels for sports cars.',
    category: 'alloy',
    stock: 15,
    isAvailable: true,
    featured: true,
  },
  {
    name: 'Ultimate Alloy Wheel 20"',
    brand: 'UltimateWheels',
    size: '20"',
    price: 45999,
    originalPrice: 52999,
    description: 'Premium large alloy wheels for SUVs and luxury cars.',
    category: 'alloy',
    stock: 10,
    isAvailable: true,
    featured: true,
  },
  {
    name: 'Steel Wheel 14"',
    brand: 'SteelPro',
    size: '14"',
    price: 8999,
    originalPrice: 11999,
    description: 'Durable steel wheels for all-weather performance.',
    category: 'steel',
    stock: 100,
    isAvailable: true,
  },
  {
    name: 'Wheel Cover Set',
    brand: 'AutoStyle',
    size: '14"',
    price: 2999,
    originalPrice: 4999,
    description: 'Stylish wheel covers for steel wheels.',
    category: 'accessories',
    stock: 200,
    isAvailable: true,
  },
  {
    name: 'Tire Pressure Monitor',
    brand: 'SafeDrive',
    size: 'Universal',
    price: 4999,
    originalPrice: 6999,
    description: 'Wireless tire pressure monitoring system.',
    category: 'accessories',
    stock: 75,
    isAvailable: true,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();
    
    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin',
    });
    
    // Create regular user
    const user = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'user',
    });
    
    // Insert products
    await Product.insertMany(products);
    
    console.log('Database seeded successfully!');
    console.log(`Admin created: ${admin.email} / ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    console.log(`User created: ${user.email} / password123`);
    console.log(`Products added: ${products.length}`);
    
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();