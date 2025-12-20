const axios = require("axios");

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

// Cache for daily insights (24 hours)
let insightCache = {};
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Generate AI insight based on user preferences and market data
 * @param {Object} userData - User preferences and data
 * @param {string[]} userData.cryptoAssets - User's preferred crypto assets
 * @param {string} userData.investorType - User's investor type
 * @param {Array} marketData - Current market data (coin prices)
 * @returns {Promise<string>} AI-generated insight
 */
async function generateInsight(userData, marketData = []) {
  try {
    const { cryptoAssets, investorType } = userData;
    
    // Create cache key based on date and user preferences
    const today = new Date().toISOString().split("T")[0];
    const cacheKey = `${today}-${investorType}-${cryptoAssets.sort().join(",")}`;

    // Check cache
    if (insightCache[cacheKey] && Date.now() - insightCache[cacheKey].timestamp < CACHE_DURATION) {
      return insightCache[cacheKey].data;
    }

    // Build market summary
    const marketSummary = marketData
      .map(coin => `${coin.name}: $${coin.price.toFixed(2)} (${coin.change24h > 0 ? "+" : ""}${coin.change24h.toFixed(2)}%)`)
      .join(", ");

    // Create prompt based on investor type
    const prompts = {
      "HODler": `As a long-term HODler interested in ${cryptoAssets.join(", ")}, provide a brief daily insight (2-3 sentences) about the current market conditions and why holding these assets might be beneficial. Current prices: ${marketSummary || "Data unavailable"}.`,
      "Day Trader": `As a day trader focused on ${cryptoAssets.join(", ")}, provide a brief daily trading insight (2-3 sentences) about short-term opportunities and market movements. Current prices: ${marketSummary || "Data unavailable"}.`,
      "NFT Collector": `As an NFT collector interested in ${cryptoAssets.join(", ")}, provide a brief daily insight (2-3 sentences) about the NFT market and how these cryptocurrencies relate to NFT trading. Current prices: ${marketSummary || "Data unavailable"}.`,
      "DeFi Enthusiast": `As a DeFi enthusiast interested in ${cryptoAssets.join(", ")}, provide a brief daily insight (2-3 sentences) about DeFi opportunities and protocol developments. Current prices: ${marketSummary || "Data unavailable"}.`,
      "Other": `As a crypto investor interested in ${cryptoAssets.join(", ")}, provide a brief daily insight (2-3 sentences) about the current market and these assets. Current prices: ${marketSummary || "Data unavailable"}.`,
    };

    const prompt = prompts[investorType] || prompts["Other"];

    // Call OpenRouter API
    const response = await axios.post(
      OPENROUTER_API_URL,
      {
        model: "meta-llama/llama-3.2-3b-instruct:free", // Free model
        messages: [
          {
            role: "system",
            content: "You are a helpful crypto market analyst. Provide concise, informative insights.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 200,
      },
      {
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          "HTTP-Referer": process.env.APP_URL || "http://localhost:3001",
          "X-Title": "Crypto Advisor",
          "Content-Type": "application/json",
        },
        timeout: 30000,
      }
    );

    const insight = response.data.choices[0]?.message?.content || "Market analysis unavailable at this time.";

    // Update cache
    insightCache[cacheKey] = {
      data: insight,
      timestamp: Date.now(),
    };

    return insight;
  } catch (error) {
    console.error("OpenRouter API error:", error.message);
    
    // Fallback insight
    const fallbackInsights = [
      `Today's market shows interesting movements in ${userData.cryptoAssets.join(", ")}. Keep an eye on key support and resistance levels.`,
      `As a ${userData.investorType}, consider the long-term potential of your chosen assets. Market volatility is normal in crypto.`,
      `The crypto market continues to evolve. Stay informed about developments in ${userData.cryptoAssets.join(", ")}.`,
    ];
    
    return fallbackInsights[Math.floor(Math.random() * fallbackInsights.length)];
  }
}

module.exports = { generateInsight };

