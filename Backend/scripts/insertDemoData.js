// E:\ALLoy\Backend\scripts\insertDemoData.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import Models
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// Demo Data with CORRECT size values
const demoData = {
  users: [
    {
      name: 'Admin User',
      email: 'admin@alloywheels.com',
      password: 'Admin123',
      role: 'admin',
      phone: '9876543210',
      address: {
        street: '123 Admin Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001',
        country: 'India'
      }
    },
    {
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      password: 'Rahul123',
      role: 'user',
      phone: '9876543211',
      address: {
        street: '45, Green Park',
        city: 'Delhi',
        state: 'Delhi',
        zipCode: '110001',
        country: 'India'
      }
    },
    {
      name: 'Priya Patel',
      email: 'priya@example.com',
      password: 'Priya123',
      role: 'user',
      phone: '9876543212',
      address: {
        street: '789, Brigade Road',
        city: 'Bangalore',
        state: 'Karnataka',
        zipCode: '560001',
        country: 'India'
      }
    },
    {
      name: 'Amit Kumar',
      email: 'amit@example.com',
      password: 'Amit123',
      role: 'user',
      phone: '9876543213',
      address: {
        street: '123, Anna Nagar',
        city: 'Chennai',
        state: 'Tamil Nadu',
        zipCode: '600001',
        country: 'India'
      }
    }
  ],

  products: [
    // 12" Wheels
    {
      name: 'Classic Alloy Wheel 12" Silver',
      brand: 'AlloyMaster',
      size: '12"',
      price: 24999,
      originalPrice: 29999,
      description: 'Premium quality alloy wheel for compact cars. Lightweight design improves fuel efficiency.',
      stock: 50,
      category: 'alloy',
      isAvailable: true,
      featured: true,
      specifications: {
        material: 'Aluminum Alloy',
        weight: '8.5 kg',
        finish: 'Diamond Cut Silver',
        boltPattern: '4x100',
        offset: 'ET35',
        color: 'Silver',
        warranty: '3 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'wheel12_1' }]
    },
    {
      name: 'Sport Edition 12" Black',
      brand: 'SportWheel',
      size: '12"',
      price: 22999,
      originalPrice: 27999,
      description: 'Sporty design alloy wheels with enhanced durability.',
      stock: 35,
      category: 'alloy',
      isAvailable: true,
      featured: false,
      specifications: {
        material: 'Aluminum Alloy',
        weight: '8.2 kg',
        finish: 'Matt Black',
        boltPattern: '4x100',
        color: 'Black',
        warranty: '3 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'sport12_1' }]
    },

    // 14" Wheels
    {
      name: 'Premium Alloy Wheel 14" Machined',
      brand: 'LuxuryRide',
      size: '14"',
      price: 28999,
      originalPrice: 34999,
      description: 'Elegant design alloy wheels perfect for sedans.',
      stock: 45,
      category: 'alloy',
      isAvailable: true,
      featured: true,
      specifications: {
        material: 'Aluminum Alloy',
        weight: '9.2 kg',
        finish: 'Machined Silver',
        boltPattern: '4x100',
        offset: 'ET40',
        color: 'Silver',
        warranty: '4 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'premium14_1' }]
    },
    {
      name: 'Performance Plus 14" Gun Metal',
      brand: 'SpeedMaster',
      size: '14"',
      price: 31999,
      originalPrice: 37999,
      description: 'High-performance alloy wheels for sporty driving.',
      stock: 30,
      category: 'alloy',
      isAvailable: true,
      featured: true,
      specifications: {
        material: 'Forged Aluminum',
        weight: '7.8 kg',
        finish: 'Gun Metal',
        boltPattern: '4x100',
        color: 'Grey',
        warranty: '5 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'performance14_1' }]
    },

    // 16" Wheels
    {
      name: 'Elite Alloy Wheel 16" Diamond Cut',
      brand: 'EliteWheels',
      size: '16"',
      price: 35999,
      originalPrice: 42999,
      description: 'Premium quality alloy wheels for SUVs.',
      stock: 40,
      category: 'alloy',
      isAvailable: true,
      featured: true,
      specifications: {
        material: 'Aluminum Alloy',
        weight: '10.5 kg',
        finish: 'Diamond Cut Black',
        boltPattern: '5x112',
        offset: 'ET45',
        color: 'Black Silver',
        warranty: '4 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'elite16_1' }]
    },
    {
      name: 'Racing Pro 16" Red',
      brand: 'RaceTech',
      size: '16"',
      price: 39999,
      originalPrice: 45999,
      description: 'Professional racing grade alloy wheels.',
      stock: 20,
      category: 'alloy',
      isAvailable: true,
      featured: false,
      specifications: {
        material: 'Forged Aluminum',
        weight: '8.5 kg',
        finish: 'Racing Red',
        boltPattern: '5x114.3',
        color: 'Red',
        warranty: '5 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'racing16_1' }]
    },

    // 18" Wheels
    {
      name: 'Ultimate Alloy Wheel 18" Chrome',
      brand: 'UltimateWheels',
      size: '18"',
      price: 45999,
      originalPrice: 52999,
      description: 'Premium large alloy wheels for luxury SUVs.',
      stock: 25,
      category: 'alloy',
      isAvailable: true,
      featured: true,
      specifications: {
        material: 'Aluminum Alloy',
        weight: '11.5 kg',
        finish: 'Chrome Shadow',
        boltPattern: '5x120',
        offset: 'ET48',
        color: 'Chrome',
        warranty: '4 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'ultimate18_1' }]
    },
    {
      name: 'Designer Series 18" Two-Tone',
      brand: 'DesignWheel',
      size: '18"',
      price: 49999,
      originalPrice: 59999,
      description: 'Designer alloy wheels with unique patterns.',
      stock: 15,
      category: 'alloy',
      isAvailable: true,
      featured: false,
      specifications: {
        material: 'Aluminum Alloy',
        weight: '10.8 kg',
        finish: 'Two-Tone',
        boltPattern: '5x112',
        color: 'Black/Gold',
        warranty: '3 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'designer18_1' }]
    },

    // 20" Wheels
    {
      name: 'Premium Luxury 20" Polished',
      brand: 'LuxuryWheels',
      size: '20"',
      price: 59999,
      originalPrice: 69999,
      description: 'Top-of-the-line alloy wheels for luxury vehicles.',
      stock: 10,
      category: 'alloy',
      isAvailable: true,
      featured: true,
      specifications: {
        material: 'Forged Aluminum',
        weight: '12.5 kg',
        finish: 'Polished Chrome',
        boltPattern: '5x130',
        offset: 'ET50',
        color: 'Chrome',
        warranty: '5 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'luxury20_1' }]
    },

    // Steel Wheels
    {
      name: 'Durable Steel Wheel 14"',
      brand: 'SteelPro',
      size: '14"',
      price: 8999,
      originalPrice: 11999,
      description: 'Strong and durable steel wheels for all-weather performance.',
      stock: 100,
      category: 'steel',
      isAvailable: true,
      featured: false,
      specifications: {
        material: 'Steel',
        weight: '12 kg',
        finish: 'Black Paint',
        boltPattern: '4x100',
        color: 'Black',
        warranty: '2 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'steel14_1' }]
    },
    {
      name: 'Heavy Duty Steel 16"',
      brand: 'SteelPro',
      size: '16"',
      price: 10999,
      originalPrice: 13999,
      description: 'Heavy-duty steel wheels for commercial vehicles.',
      stock: 75,
      category: 'steel',
      isAvailable: true,
      featured: false,
      specifications: {
        material: 'Reinforced Steel',
        weight: '14 kg',
        finish: 'Black Powder Coat',
        boltPattern: '5x114.3',
        color: 'Black',
        warranty: '2 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'heavysteel16_1' }]
    },

    // Accessories
    {
      name: 'Premium Wheel Cover Set',
      brand: 'AutoStyle',
      size: '14"',
      price: 2999,
      originalPrice: 4999,
      description: 'Stylish wheel covers to enhance the look of your steel wheels.',
      stock: 200,
      category: 'accessories',
      isAvailable: true,
      featured: false,
      specifications: {
        material: 'ABS Plastic',
        fitment: '14-16 inch',
        set: '4 Pieces',
        warranty: '1 Year'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'covers_1' }]
    },
    {
      name: 'Tire Pressure Monitoring System',
      brand: 'SafeDrive',
      size: '14"',
      price: 4999,
      originalPrice: 6999,
      description: 'Wireless TPMS with real-time pressure monitoring.',
      stock: 150,
      category: 'accessories',
      isAvailable: true,
      featured: true,
      specifications: {
        type: 'External Sensors',
        display: 'LCD Color Screen',
        accuracy: '+/- 1 PSI',
        warranty: '2 Years'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'tpms_1' }]
    },
    {
      name: 'Anti-Theft Wheel Lock Set',
      brand: 'SecureWheel',
      size: '14"',
      price: 1499,
      originalPrice: 2499,
      description: 'Anti-theft wheel lock nuts for all alloy wheels.',
      stock: 300,
      category: 'accessories',
      isAvailable: true,
      featured: false,
      specifications: {
        material: 'Hardened Steel',
        set: '4 Locks + 2 Keys',
        warranty: '1 Year'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'locks_1' }]
    },
    {
      name: 'Complete Alloy Wheel Cleaning Kit',
      brand: 'CleanMaster',
      size: '14"',
      price: 999,
      originalPrice: 1499,
      description: 'Complete cleaning kit for maintaining your alloy wheels.',
      stock: 500,
      category: 'accessories',
      isAvailable: true,
      featured: false,
      specifications: {
        includes: 'Cleaner, Brush, Microfiber Cloth',
        volume: '500ml',
        warranty: '6 Months'
      },
      images: [{ url: 'https://via.placeholder.com/500', publicId: 'cleaner_1' }]
    }
  ]
};

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/alloy_wheels_db';

const insertDemoData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log('🗑️  Cleared existing collections');

    // Hash passwords and insert users
    const usersWithHash = await Promise.all(
      demoData.users.map(async (user) => {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        return { ...user, password: hashedPassword, createdAt: new Date() };
      })
    );

    const insertedUsers = await User.insertMany(usersWithHash);
    console.log(`✅ Inserted ${insertedUsers.length} users`);

    // Insert products
    const productsWithDate = demoData.products.map(product => ({
      ...product,
      createdAt: new Date(),
      ratings: 4.5,
      numReviews: 100
    }));
    
    const insertedProducts = await Product.insertMany(productsWithDate);
    console.log(`✅ Inserted ${insertedProducts.length} products`);

    // Create sample orders with COMPLETE shipping address including phone
    if (insertedUsers.length > 1 && insertedProducts.length > 0) {
      const sampleOrders = [
        {
          user: insertedUsers[1]._id, // Rahul
          orderItems: [
            {
              product: insertedProducts[0]._id,
              name: insertedProducts[0].name,
              size: insertedProducts[0].size,
              quantity: 4,
              price: insertedProducts[0].price,
              image: insertedProducts[0].images[0]?.url
            }
          ],
          shippingAddress: {
            street: insertedUsers[1].address.street,
            city: insertedUsers[1].address.city,
            state: insertedUsers[1].address.state,
            zipCode: insertedUsers[1].address.zipCode,
            country: insertedUsers[1].address.country,
            phone: insertedUsers[1].phone  // Added phone number
          },
          paymentMethod: 'COD',
          itemsPrice: insertedProducts[0].price * 4,
          taxPrice: insertedProducts[0].price * 4 * 0.18,
          shippingPrice: 0,
          totalPrice: (insertedProducts[0].price * 4) + (insertedProducts[0].price * 4 * 0.18),
          orderStatus: 'Delivered',
          isPaid: true,
          paidAt: new Date(),
          isDelivered: true,
          deliveredAt: new Date(),
          createdAt: new Date()
        },
        {
          user: insertedUsers[2]._id, // Priya
          orderItems: [
            {
              product: insertedProducts[2]._id,
              name: insertedProducts[2].name,
              size: insertedProducts[2].size,
              quantity: 4,
              price: insertedProducts[2].price,
              image: insertedProducts[2].images[0]?.url
            }
          ],
          shippingAddress: {
            street: insertedUsers[2].address.street,
            city: insertedUsers[2].address.city,
            state: insertedUsers[2].address.state,
            zipCode: insertedUsers[2].address.zipCode,
            country: insertedUsers[2].address.country,
            phone: insertedUsers[2].phone  // Added phone number
          },
          paymentMethod: 'Card',
          itemsPrice: insertedProducts[2].price * 4,
          taxPrice: insertedProducts[2].price * 4 * 0.18,
          shippingPrice: 0,
          totalPrice: (insertedProducts[2].price * 4) + (insertedProducts[2].price * 4 * 0.18),
          orderStatus: 'Processing',
          isPaid: true,
          paidAt: new Date(),
          isDelivered: false,
          createdAt: new Date()
        },
        {
          user: insertedUsers[3]._id, // Amit
          orderItems: [
            {
              product: insertedProducts[4]._id,
              name: insertedProducts[4].name,
              size: insertedProducts[4].size,
              quantity: 4,
              price: insertedProducts[4].price,
              image: insertedProducts[4].images[0]?.url
            },
            {
              product: insertedProducts[12]._id,
              name: insertedProducts[12].name,
              size: insertedProducts[12].size,
              quantity: 1,
              price: insertedProducts[12].price,
              image: insertedProducts[12].images[0]?.url
            }
          ],
          shippingAddress: {
            street: insertedUsers[3].address.street,
            city: insertedUsers[3].address.city,
            state: insertedUsers[3].address.state,
            zipCode: insertedUsers[3].address.zipCode,
            country: insertedUsers[3].address.country,
            phone: insertedUsers[3].phone  // Added phone number
          },
          paymentMethod: 'UPI',
          itemsPrice: (insertedProducts[4].price * 4) + insertedProducts[12].price,
          taxPrice: ((insertedProducts[4].price * 4) + insertedProducts[12].price) * 0.18,
          shippingPrice: 500,
          totalPrice: ((insertedProducts[4].price * 4) + insertedProducts[12].price) + 
                     (((insertedProducts[4].price * 4) + insertedProducts[12].price) * 0.18) + 500,
          orderStatus: 'Shipped',
          isPaid: true,
          paidAt: new Date(),
          isDelivered: false,
          createdAt: new Date()
        }
      ];

      const insertedOrders = await Order.insertMany(sampleOrders);
      console.log(`✅ Inserted ${insertedOrders.length} sample orders`);
    }

    console.log('\n' + '='.repeat(50));
    console.log('🎉 DEMO DATA INSERTED SUCCESSFULLY!');
    console.log('='.repeat(50));
    
    console.log('\n📊 Database Summary:');
    console.log(`   👥 Users: ${insertedUsers.length}`);
    console.log(`   📦 Products: ${insertedProducts.length}`);
    console.log(`   📝 Orders: 3`);
    
    console.log('\n🔑 Login Credentials:');
    console.log('   👑 Admin User:');
    console.log(`      Email: admin@alloywheels.com`);
    console.log(`      Password: Admin123`);
    console.log('\n   👤 Regular Users:');
    console.log(`      Rahul: rahul@example.com / Rahul123`);
    console.log(`      Priya: priya@example.com / Priya123`);
    console.log(`      Amit: amit@example.com / Amit123`);
    
    console.log('\n📦 Products by Size:');
    const sizes = ['12"', '14"', '16"', '18"', '20"'];
    sizes.forEach(size => {
      const count = demoData.products.filter(p => p.size === size).length;
      console.log(`   ${size}: ${count} products`);
    });
    
    console.log('\n📝 Orders Created:');
    console.log(`   Order 1: Delivered - ₹${(insertedProducts[0].price * 4 * 1.18).toLocaleString()}`);
    console.log(`   Order 2: Processing - ₹${(insertedProducts[2].price * 4 * 1.18).toLocaleString()}`);
    console.log(`   Order 3: Shipped - ₹${(((insertedProducts[4].price * 4) + insertedProducts[12].price) * 1.18 + 500).toLocaleString()}`);
    
    console.log('\n✅ Database is ready for use!');
    console.log('='.repeat(50));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.errors) {
      console.error('Validation Errors:');
      Object.keys(error.errors).forEach(key => {
        console.error(`   - ${key}: ${error.errors[key].message}`);
      });
    }
    process.exit(1);
  }
};

// Run the insertion
insertDemoData();