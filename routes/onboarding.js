const express = require("express");
const UserPreferences = require("../models/UserPreferences");
const auth = require("../middleware/auth");

const router = express.Router();

// Save user preferences (protected route)
router.post("/", auth, async (req, res) => {
  try {
    const { cryptoAssets, investorType, contentTypes } = req.body;

    // Validation
    if (!cryptoAssets || !Array.isArray(cryptoAssets) || cryptoAssets.length === 0) {
      return res.status(400).json({ error: "At least one crypto asset is required" });
    }

    if (!investorType) {
      return res.status(400).json({ error: "Investor type is required" });
    }

    if (!contentTypes || !Array.isArray(contentTypes) || contentTypes.length === 0) {
      return res.status(400).json({ error: "At least one content type is required" });
    }

    // Valid investor types
    const validInvestorTypes = ["HODler", "Day Trader", "NFT Collector", "DeFi Enthusiast", "Other"];
    if (!validInvestorTypes.includes(investorType)) {
      return res.status(400).json({ error: "Invalid investor type" });
    }

    // Valid content types
    const validContentTypes = ["Market News", "Charts", "Social", "Fun"];
    const invalidContentTypes = contentTypes.filter(ct => !validContentTypes.includes(ct));
    if (invalidContentTypes.length > 0) {
      return res.status(400).json({ error: "Invalid content types" });
    }

    // Update or create user preferences
    const userPreferences = await UserPreferences.findOneAndUpdate(
      { userId: req.user._id },
      {
        cryptoAssets,
        investorType,
        contentTypes,
        completedOnboarding: true,
      },
      { new: true, upsert: true }
    );

    res.json({
      message: "Preferences saved successfully",
      preferences: userPreferences,
    });
  } catch (error) {
    console.error("Onboarding error:", error);
    res.status(500).json({ error: "Server error saving preferences" });
  }
});

// Get user preferences (protected route)
router.get("/", auth, async (req, res) => {
  try {
    const userPreferences = await UserPreferences.findOne({ userId: req.user._id });
    
    if (!userPreferences) {
      return res.json({
        completedOnboarding: false,
        preferences: null,
      });
    }

    res.json({
      completedOnboarding: userPreferences.completedOnboarding,
      preferences: userPreferences,
    });
  } catch (error) {
    console.error("Get preferences error:", error);
    res.status(500).json({ error: "Server error fetching preferences" });
  }
});

module.exports = router;

