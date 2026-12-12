const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

const checkUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kurti-ecommerce');
    const user = await User.findOne({ email: 'shahanababu99@gmail.com' });
    if (user) {
      console.log(`User found: ${user.name}, isAdmin: ${user.isAdmin}`);
    } else {
      console.log('User not found.');
    }
    await mongoose.connection.close();
  } catch (error) {
    console.error('Error:', error);
  }
};

checkUser();
