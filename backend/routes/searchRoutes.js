const router = require("express").Router();
const Product = require("../models/Product");
const Category = require("../models/Category");


router.get("/", async (req, res) => {
  try {
    const { query, category, page = 1, limit = 10 } = req.query;
    let searchQuery = {};
    
    if (category) {
      searchQuery.categoryId = category;
    }
    
    if (query) {
      searchQuery.name = { $regex: query, $options: 'i' };
    }
    
    const products = await Product.find(searchQuery)
      .populate('categoryId', 'name displayName')
       .limit(limit * 1)
       .skip((page - 1) * limit)
      .exec();
    
    const productsWithPricing = products.map(product => ({
      ...product.toObject(),
      pricing: {
        basePrice: Math.floor(Math.random() * 1000) + 100,
        currency: 'USD'
      }
    }));
    
    const count = await Product.countDocuments(searchQuery);
    
    res.json({
      success: true,
      data: {
        products: productsWithPricing,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: count,
          pages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Search failed",
      error: error.message
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const { query, category, page = 1, limit = 10 } = req.body;
    let searchQuery = {};
    
    if (category) {
      searchQuery.categoryId = category;
    }
    
    if (query) {
      searchQuery.name = { $regex: query, $options: 'i' };
    }
    
    const products = await Product.find(searchQuery)
      .populate('categoryId', 'name displayName')
        .limit(limit * 1)
       .skip((page - 1) * limit)
       .exec();
  
    const productsWithPricing = products.map(product => ({
      ...product.toObject(),
      pricing: {
        basePrice: Math.floor(Math.random() * 1000) + 100,
        currency: 'USD'
      }
    }));
    
    const count = await Product.countDocuments(searchQuery);
    
    res.json({
      success: true,
      data: {
        products: productsWithPricing,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: count,
          pages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Search failed",
      error: error.message
    });
  }
});

router.get("/suggestions", async (req, res) => {
  try {
    const { query, limit = 5 } = req.query;
    
    if (!query) {
      return res.json({ success: true, data: [] });
    }
    
    const products = await Product.find({
      name: { $regex: query, $options: 'i' }
    })
    .select('name')
    .limit(parseInt(limit));
    
    const suggestions = products.map(p => ({
      text: p.name,
      description: ""
    }));
    
    res.json({ success: true, data: suggestions });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get suggestions",
      error: error.message
    });
  }
});

module.exports = router;
