const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

const promoteToAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kurti-ecommerce');
    const email = 'shahanababu99@gmail.com';
    const user = await User.findOne({ email });
    if (user) {
      user.isAdmin = true;
      await user.save();
      console.log(`User ${email} promoted to Admin successfully!`);
    } else {
      console.log(`User ${email} not found in the database. Please make sure you have registered first.`);
    }
    await mongoose.connection.close();
  } catch (error) {
    console.error('Error promoting user:', error);
    process.exit(1);
  }
};

promoteToAdmin();
