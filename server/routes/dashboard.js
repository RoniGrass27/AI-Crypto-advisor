const express = require("express");
const auth = require("../middleware/auth");
const UserPreferences = require("../models/UserPreferences");
const { getCoinPrices } = require("../services/coinGecko");
const { getCryptoNews } = require("../services/cryptoPanic");
const { generateInsight } = require("../services/openRouter");
const { getCryptoMeme } = require("../services/meme");

const router = express.Router();

// Get daily dashboard content (protected route)
router.get("/", auth, async (req, res) => {
  try {
    // Get user preferences
    const userPreferences = await UserPreferences.findOne({ userId: req.user._id });

    if (!userPreferences || !userPreferences.completedOnboarding) {
      return res.status(400).json({
        error: "Please complete onboarding first",
        completedOnboarding: false,
      });
    }

    // Determine user preferences for content types
    const contentTypes = userPreferences.contentTypes || [];
    const isNewsPreferred = contentTypes.includes("Market News");
    const isChartsPreferred = contentTypes.includes("Charts");
    const isSocialPreferred = contentTypes.includes("Social");
    const isFunPreferred = contentTypes.includes("Fun");

    // Adjust content amounts based on preferences
    // Preferred sections get more content, non-preferred get less
    const newsLimit = isNewsPreferred ? 5 : 3;
    const cryptoAssets = userPreferences.cryptoAssets || [];
    
    // Always fetch all 4 content types for dashboard
    // Fetch all content in parallel
    const [news, prices, meme] = await Promise.allSettled([
      getCryptoNews(newsLimit),
      cryptoAssets.length > 0 ? getCoinPrices(cryptoAssets) : Promise.resolve([]),
      getCryptoMeme(),
    ]);

    // Generate AI insight (needs market data)
    let insight = null;
    try {
      const marketData = prices.status === "fulfilled" ? prices.value : [];
      insight = await generateInsight(
        {
          cryptoAssets: userPreferences.cryptoAssets,
          investorType: userPreferences.investorType,
        },
        marketData
      );
    } catch (error) {
      console.error("Error generating insight:", error);
      insight = "Daily insight unavailable at this time.";
    }

    // Build response - always return all 4 sections with priority information
    const dashboard = {
      news: news.status === "fulfilled" ? news.value : [],
      prices: prices.status === "fulfilled" ? prices.value : [],
      insight: {
        id: `insight-${new Date().toISOString().split("T")[0]}`,
        content: insight,
        investorType: userPreferences.investorType,
        timestamp: new Date().toISOString(),
      },
      meme: meme.status === "fulfilled" ? meme.value : null,
      // Include content type preferences for frontend to prioritize sections
      preferences: {
        preferredTypes: contentTypes,
        isNewsPreferred,
        isChartsPreferred,
        isSocialPreferred,
        isFunPreferred,
      },
    };

    res.json(dashboard);
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ error: "Server error fetching dashboard" });
  }
});

module.exports = router;

