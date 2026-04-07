const mongoose = require("mongoose");

const pricingSchema = new mongoose.Schema({
  basePrice: { type: Number, required: true, min: 0 },
  salePrice: { type: Number, min: 0, default: null },
  currency: { type: String, default: "USD" }
}, { _id: false });

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  attributes: { type: mongoose.Schema.Types.Mixed, default: {} },
  description: { type: String, trim: true, default: "" },
  highlights: [{ type: String, trim: true }],
  pricing: { type: pricingSchema, required: true },
  status: { 
    type: String, 
    enum: ["active", "inactive", "draft", "discontinued"], 
    default: "draft" 
  },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual to map categoryId to category for frontend compatibility
ProductSchema.virtual("category", {
  ref: "Category",
  localField: "categoryId",
  foreignField: "_id",
  justOne: true
});

module.exports = mongoose.model("Product", ProductSchema);