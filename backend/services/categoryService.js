const Category = require("../models/Category");

exports.createCategory = (data) => Category.create(data);
exports.getCategories = () => Category.find();
exports.getCategoryById = (id) => Category.findById(id);
exports.deleteCategoryById = (id) => Category.findByIdAndDelete(id);