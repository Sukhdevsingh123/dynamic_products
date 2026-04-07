const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('../models/Product');
const Category = require('../models/Category');

async function fixMacBookCategory() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Get laptops category
    const laptopCategory = await Category.findOne({ name: 'laptops' });
    if (!laptopCategory) {
      console.error('Laptops category not found');
      process.exit(1);
    }

    // Update MacBook Pro to have the correct category
    const result = await Product.updateOne(
      { name: 'MacBook Pro 14-inch' },
      { categoryId: laptopCategory._id }
    );

    console.log(`Updated ${result.modifiedCount} MacBook Pro product(s)`);
    console.log('MacBook category fixed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error fixing MacBook category:', error);
    process.exit(1);
  }
}

fixMacBookCategory();
