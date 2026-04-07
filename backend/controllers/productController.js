const service = require("../services/productService");

exports.create = async (req, res, next) => {
  try {
    const data = await service.createProduct(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const data = await service.getProducts(req.query);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const data = await service.getProductById(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const data = await service.updateProduct(req.params.id, req.body);
    if (!data) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const data = await service.deleteProduct(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, message: "Product deleted successfully", data });
  } catch (err) {
    next(err);
  }
};

exports.getFilters = async (req, res, next) => {
  try {
    const data = await service.getFilters(req.params.categoryId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};