const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('../models/Product');
const Category = require('../models/Category');

async function fixProductCategories() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Get all categories
    const categories = await Category.find({});
    console.log('Found categories:', categories.length);

    // Create a mapping of category names to IDs
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    console.log('Category mapping:', categoryMap);

    // Update products based on their attributes
    const products = await Product.find({});
    console.log('Found products:', products.length);

    for (const product of products) {
      let categoryId = null;

      // Determine category based on product attributes
      if (product.attributes.ram || product.attributes.processor || product.attributes.storage || product.attributes.has5G) {
        // Mobile phone attributes
        categoryId = categoryMap['mobile-phones'];
      } else if (product.attributes.material || product.attributes.style || product.attributes.hasStones) {
        // Bangle attributes  
        categoryId = categoryMap['bangles'];
      } else if (product.attributes.operatingSystem || product.attributes.graphics) {
        // Laptop attributes
        categoryId = categoryMap['laptops'];
      }

      if (categoryId) {
        await Product.findByIdAndUpdate(product._id, { categoryId });
        console.log(`Updated product "${product.name}" with categoryId: ${categoryId}`);
      } else {
        console.log(`Could not determine category for product: ${product.name}`);
      }
    }

    console.log('Product categories fixed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error fixing product categories:', error);
    process.exit(1);
  }
}

fixProductCategories();
