const axios = require("axios");

const COINGECKO_API_URL = process.env.COINGECKO_API_URL || "https://api.coingecko.com/api/v3";

// Cache for coin prices (5 minutes)
let priceCache = {};
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Get coin prices for specified crypto assets from CoinGecko API
 * Includes caching for 5 minutes to reduce API calls
 * @param {string[]} cryptoAssets - Array of coin IDs or common names (e.g., ['bitcoin', 'ethereum', 'BTC', 'ETH'])
 * @returns {Promise<Array>} Array of coin price objects with id, name, price, change24h, volume24h, marketCap
 */
async function getCoinPrices(cryptoAssets) {
  try {
    // Normalize coin names to CoinGecko IDs
    const coinIds = cryptoAssets.map(asset => {
      // Map common names to CoinGecko IDs
      const mapping = {
        bitcoin: "bitcoin",
        btc: "bitcoin",
        ethereum: "ethereum",
        eth: "ethereum",
        "usd-coin": "usd-coin",
        usdc: "usd-coin",
        binancecoin: "binancecoin",
        bnb: "binancecoin",
        solana: "solana",
        sol: "solana",
        cardano: "cardano",
        ada: "cardano",
        ripple: "ripple",
        xrp: "ripple",
        polkadot: "polkadot",
        dot: "polkadot",
        dogecoin: "dogecoin",
        doge: "dogecoin",
      };
      return mapping[asset.toLowerCase()] || asset.toLowerCase();
    });

    // Remove duplicates
    const uniqueCoinIds = [...new Set(coinIds)];
    const cacheKey = uniqueCoinIds.sort().join(",");

    // Check cache
    if (priceCache[cacheKey] && Date.now() - priceCache[cacheKey].timestamp < CACHE_DURATION) {
      return priceCache[cacheKey].data;
    }

    // Fetch from API
    const response = await axios.get(`${COINGECKO_API_URL}/simple/price`, {
      params: {
        ids: uniqueCoinIds.join(","),
        vs_currencies: "usd",
        include_24hr_change: true,
        include_24hr_vol: true,
        include_market_cap: true,
      },
      timeout: 10000,
    });

    // Transform data
    const prices = Object.entries(response.data).map(([id, data]) => ({
      id,
      name: id.charAt(0).toUpperCase() + id.slice(1),
      price: data.usd,
      change24h: data.usd_24h_change || 0,
      volume24h: data.usd_24h_vol || 0,
      marketCap: data.usd_market_cap || 0,
    }));

    // Update cache
    priceCache[cacheKey] = {
      data: prices,
      timestamp: Date.now(),
    };

    return prices;
  } catch (error) {
    console.error("CoinGecko API error:", error.message);
    // Return empty array on error
    return [];
  }
}

module.exports = { getCoinPrices };

