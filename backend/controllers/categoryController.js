const service = require("../services/categoryService");

exports.create = async (req, res, next) => {
  try {
    const data = await service.createCategory(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const data = await service.getCategories();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const data = await service.getCategoryById(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.getAttributes = async (req, res, next) => {
  try {
    const cat = await service.getCategoryById(req.params.id);
    if (!cat) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    res.json({ success: true, data: cat.attributes || [] });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const data = await service.updateCategory(req.params.id, req.body);
    if (!data) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.deleteById = async (req, res, next) => {
  try {
    const result = await service.deleteCategoryById(req.params.id);
    if (!result) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    res.json({ success: true, message: "Category deleted successfully" });
  } catch (err) {
    next(err);
  }
};