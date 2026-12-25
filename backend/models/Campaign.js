const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  businessName: {
    type: String,
    required: [true, "Business name is required"],
    trim: true,
    minlength: [2, "Business name must be at least 2 characters"],
    maxlength: [100, "Business name cannot exceed 100 characters"],
  },

  productName: {
    type: String,
    required: [true, "Product name is required"],
    trim: true,
    minlength: [2, "Product name must be at least 2 characters"],
    maxlength: [100, "Product name cannot exceed 100 characters"],
  },

  industry: {
    type: String,
    required: true,
    trim: true,
  },

  marketingGoals: {
    type: String,
    required: true,
    trim: true,
  },

  targetGeography: {
    type: String,
    required: true,
    trim: true,
  },

  idealCustomers: {
    type: String,
    required: true,
    trim: true,
  },
});

module.exports = mongoose.model("Campaign", campaignSchema);
