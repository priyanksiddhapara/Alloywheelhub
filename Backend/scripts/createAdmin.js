const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  const existing = await User.findOne({ email: 'admin@alloywheels.com' });
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }

  await User.create({
    name: 'Admin',
    email: 'admin@alloywheels.com',
    password: 'Admin123',
    role: 'admin',
  });

  console.log('✅ Admin user created: admin@alloywheels.com / Admin123');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
