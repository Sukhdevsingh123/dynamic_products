const mongoose = require("mongoose");

const attributeSchema = new mongoose.Schema({
  name: String,
  type: String,
  required: Boolean,
  placeholder: String,
  options: [String],
  validation: {
    min: Number,
    max: Number,
    minLength: Number,
    maxLength: Number,
    pattern: String
  },
  order: Number
}, { _id: false });

const CategorySchema = new mongoose.Schema({
  name: String,
  displayName: String,
  description: String,
  attributes: [attributeSchema],
  isActive: { type: Boolean, default: true },
  order: Number
});

module.exports = mongoose.model("Category", CategorySchema);