const Product = require("../models/Product");
const Category = require("../models/Category");

exports.createProduct = async (data) => {
  // Transform frontend field names to backend schema
  const productData = {
    name: data.name,
    categoryId: data.category || data.categoryId,
    attributes: data.attributes || {},
    description: data.description || "",
    highlights: data.highlights || [],
    pricing: data.pricing || { basePrice: 0, currency: "USD" },
    status: data.status || "draft"
  };
  
  return Product.create(productData);
};

exports.getProducts = async (query) => {
  const { categoryId, page = 1, limit = 12, status, search, ...attrFilters } = query;
  const mongoQuery = {};

  if (categoryId) mongoQuery.categoryId = categoryId;
  if (status) mongoQuery.status = status;
  
  // Handle text search
  if (search) {
    mongoQuery.$or = [
      { name: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } }
    ];
  }
  
  // Handle attribute filters
  Object.entries(attrFilters).forEach(([key, value]) => {
    if (value && value !== "") {
      mongoQuery[`attributes.${key}`] = value;
    }
  });

  const products = await Product.find(mongoQuery)
    .populate("categoryId", "name displayName")
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);

  const total = await Product.countDocuments(mongoQuery);

  // Transform products to match frontend expected format
  const transformedProducts = products.map(p => transformProduct(p));

  return {
    products: transformedProducts,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit)
    }
  };
};

exports.getProductById = async (id) => {
  const product = await Product.findById(id)
    .populate("categoryId", "name displayName description attributes");
  
  if (!product) return null;
  
  return transformProduct(product);
};

exports.updateProduct = async (id, data) => {
  const updateData = {
    name: data.name,
    categoryId: data.category || data.categoryId,
    attributes: data.attributes,
    description: data.description,
    highlights: data.highlights,
    pricing: data.pricing,
    status: data.status
  };
  
  // Remove undefined fields
  Object.keys(updateData).forEach(key => {
    if (updateData[key] === undefined) delete updateData[key];
  });
  
  const product = await Product.findByIdAndUpdate(
    id, 
    updateData, 
    { new: true, runValidators: true }
  ).populate("categoryId", "name displayName description attributes");
  
  return product ? transformProduct(product) : null;
};

exports.deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  return product ? transformProduct(product) : null;
};

exports.getFilters = async (categoryId) => {
  const category = await Category.findById(categoryId);
  if (!category) return {};

  const products = await Product.find({ categoryId });

  const filters = {};
  category.attributes.forEach(({ name, type, options }) => {
    filters[name] = {
      type: type || "text",
      options: options || [],
      values: new Set()
    };
  });

  products.forEach((p) => {
    Object.entries(p.attributes || {}).forEach(([k, v]) => {
      if (filters[k] && v !== undefined && v !== null && v !== "") {
        filters[k].values.add(v);
      }
    });
  });

  // Convert Sets to Arrays and format
  const formattedFilters = {};
  Object.keys(filters).forEach((k) => {
    formattedFilters[k] = {
      type: filters[k].type,
      options: Array.from(filters[k].values).sort()
    };
  });

  return formattedFilters;
};

// Helper function to transform product to frontend format
function transformProduct(product) {
  const productObj = product.toObject ? product.toObject({ virtuals: true }) : product;
  
  return {
    _id: productObj._id,
    name: productObj.name,
    category: productObj.category || productObj.categoryId,
    categoryId: productObj.categoryId,
    attributes: productObj.attributes || {},
    description: productObj.description,
    highlights: productObj.highlights || [],
    pricing: productObj.pricing || { basePrice: 0, currency: "USD" },
    status: productObj.status || "draft",
    isActive: productObj.isActive,
    createdAt: productObj.createdAt,
    updatedAt: productObj.updatedAt
  };
}