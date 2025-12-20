const mongoose = require("mongoose");

const userPreferencesSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    cryptoAssets: {
      type: [String],
      required: true,
      default: [],
    },
    investorType: {
      type: String,
      required: true,
      enum: ["HODler", "Day Trader", "NFT Collector", "DeFi Enthusiast", "Other"],
    },
    contentTypes: {
      type: [String],
      required: true,
      default: [],
      enum: ["Market News", "Charts", "Social", "Fun"],
    },
    completedOnboarding: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("UserPreferences", userPreferencesSchema);

