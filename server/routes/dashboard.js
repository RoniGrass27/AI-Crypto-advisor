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

    // Check if user wants each content type
    const wantsNews = userPreferences.contentTypes.includes("Market News");
    const wantsCharts = userPreferences.contentTypes.includes("Charts");
    const wantsInsight = userPreferences.contentTypes.includes("Social") || true; // Always show insight
    const wantsMeme = userPreferences.contentTypes.includes("Fun");

    // Fetch all content in parallel
    const [news, prices, meme] = await Promise.allSettled([
      wantsNews ? getCryptoNews(5) : Promise.resolve([]),
      wantsCharts ? getCoinPrices(userPreferences.cryptoAssets) : Promise.resolve([]),
      wantsMeme ? getCryptoMeme() : Promise.resolve(null),
    ]);

    // Generate AI insight (needs market data)
    let insight = null;
    if (wantsInsight) {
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
    }

    // Build response
    const dashboard = {
      news: wantsNews && news.status === "fulfilled" ? news.value : [],
      prices: wantsCharts && prices.status === "fulfilled" ? prices.value : [],
      insight: wantsInsight
        ? {
            id: `insight-${new Date().toISOString().split("T")[0]}`,
            content: insight,
            investorType: userPreferences.investorType,
            timestamp: new Date().toISOString(),
          }
        : null,
      meme: wantsMeme && meme.status === "fulfilled" ? meme.value : null,
    };

    res.json(dashboard);
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ error: "Server error fetching dashboard" });
  }
});

module.exports = router;

