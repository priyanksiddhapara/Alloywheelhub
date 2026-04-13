const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');

const reset = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  await User.deleteOne({ email: 'admin@alloywheels.com' });
  console.log('Old admin deleted');

  await User.create({
    name: 'Admin',
    email: 'admin@alloywheels.com',
    password: 'Admin123',
    role: 'admin',
  });

  console.log('✅ Admin recreated: admin@alloywheels.com / Admin123');
  process.exit(0);
};

reset().catch(err => { console.error(err); process.exit(1); });
