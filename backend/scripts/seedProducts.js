const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const User = require('../models/User');

dotenv.config();

const products = [
  {
    name: 'Floral Silk Kurti',
    image: '/images/floral_silk_kurti.png',
    caption: 'Handcrafted Perfection',
    description: 'A luxurious silk kurti featuring delicate floral hand-embroidery. Perfect for evening events and festivities.',
    category: 'Long Kurti',
    price: 3499,
    oldPrice: 4200,
    countInStock: 15,
    sizes: ['S', 'M', 'L', 'XL'],
    isFeatured: true,
    isNewArrival: false
  },
  {
    name: 'Indigo Cotton Kurti',
    image: '/images/indigo_cotton_kurti.png',
    caption: 'Daily Elegance',
    description: 'Breathtaking indigo blue cotton kurti with block print details. Breathable and comfortable for all-day wear.',
    category: 'Short Kurti',
    price: 1899,
    oldPrice: 2199,
    countInStock: 25,
    sizes: ['M', 'L', 'XL'],
    isFeatured: true,
    isNewArrival: true
  },
  {
    name: 'Embroidered Velvet Kurti',
    image: '/images/velvet_kurti.png',
    caption: 'Royal Texture',
    description: 'Deep maroon velvet kurti with gold zari work. A statement piece for weddings and grand celebrations.',
    category: 'Long Kurti',
    price: 5999,
    oldPrice: 7500,
    countInStock: 8,
    sizes: ['S', 'M', 'L'],
    isFeatured: false,
    isNewArrival: true
  },
  {
    name: 'Summer Breeze Kurti',
    image: '/images/summer_breeze_kurti.png',
    caption: 'Chic Simplicity',
    description: 'Lightweight linen kurti in pastel shades. Designed for maximum comfort during summer days.',
    category: 'Sleeveless Kurti',
    price: 1299,
    oldPrice: 1599,
    countInStock: 30,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isFeatured: false,
    isNewArrival: true
  },
  {
    name: 'Royal Anarkali Kurti',
    image: '/images/hero_banner_kurti.png',
    caption: 'Heritage Glamour',
    description: 'A majestic Anarkali style kurti with intricate thread work and a flowing silhouette.',
    category: 'Long Kurti',
    price: 4500,
    oldPrice: 5500,
    countInStock: 12,
    sizes: ['M', 'L', 'XL'],
    isFeatured: true,
    isNewArrival: false
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kurti-ecommerce');

    // 1. Find Admin User
    const adminUser = await User.findOne({ isAdmin: true });
    
    if (!adminUser) {
      console.log('No Admin user found. Please promote a user to admin first.');
      process.exit(1);
    }

    // 2. Clear Existing Products
    await Product.deleteMany();
    console.log('Existing products cleared.');

    // 3. Add User ID to Products
    const sampleProducts = products.map(product => {
      return { ...product, user: adminUser._id };
    });

    // 4. Seed Products
    await Product.insertMany(sampleProducts);
    console.log('Products seeded successfully!');

    await mongoose.connection.close();
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
