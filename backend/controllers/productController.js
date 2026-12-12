const Product = require('../models/Product');

const getProducts = async (req, res) => {
  const keyword = req.query.keyword
    ? { name: { $regex: req.query.keyword, $options: 'i' } }
    : {};
  const category = req.query.category ? { category: req.query.category } : {};
  const isNewArrival = req.query.newArrival === 'true' ? { isNewArrival: true } : {};

  const sortOption = req.query.sort || 'createdAt';
  let sort = { createdAt: -1 };
  if(sortOption === 'price_asc') sort = { price: 1 };
  if(sortOption === 'price_desc') sort = { price: -1 };

  const products = await Product.find({ ...keyword, ...category, ...isNewArrival }).sort(sort);
  res.json(products);
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

const createProduct = async (req, res) => {
  const product = new Product({
    name: 'Sample name',
    price: 0,
    oldPrice: 0,
    user: req.user._id,
    image: '/images/sample.jpg',
    caption: 'Sample caption',
    category: 'Short Kurti',
    countInStock: 0,
    description: 'Sample description',
    sizes: ['S', 'M', 'L', 'XL'],
    isFeatured: false,
    isNewArrival: false
  });
  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

const updateProduct = async (req, res) => {
  const { 
    name, 
    price, 
    oldPrice,
    description, 
    image, 
    caption, 
    category, 
    countInStock, 
    isNewArrival, 
    isFeatured,
    sizes 
  } = req.body;
  const product = await Product.findById(req.params.id);
  if (product) {
    product.name = name || product.name;
    product.price = price || product.price;
    product.oldPrice = oldPrice !== undefined ? oldPrice : product.oldPrice;
    product.description = description || product.description;
    product.image = image || product.image;
    product.caption = caption || product.caption || name;
    product.category = category || product.category;
    product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
    product.isNewArrival = isNewArrival !== undefined ? isNewArrival : product.isNewArrival;
    product.isFeatured = isFeatured !== undefined ? isFeatured : product.isFeatured;
    product.sizes = sizes || product.sizes;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    await Product.deleteOne({ _id: product._id });
    res.json({ message: 'Product removed' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
