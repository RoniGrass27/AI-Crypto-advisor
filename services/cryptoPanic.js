const axios = require("axios");

const CRYPTOPANIC_API_URL = "https://cryptopanic.com/api/v1/posts/";
const CRYPTOPANIC_API_KEY = process.env.CRYPTOPANIC_API_KEY;

// Cache for news (10 minutes)
let newsCache = null;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

/**
 * Get latest crypto news
 * @param {number} limit - Number of news items to return (default: 10)
 * @returns {Promise<Array>} Array of news items
 */
async function getCryptoNews(limit = 10) {
  try {
    // Check cache
    if (newsCache && Date.now() - newsCache.timestamp < CACHE_DURATION) {
      return newsCache.data.slice(0, limit);
    }

    // Build API URL
    let url = `${CRYPTOPANIC_API_URL}?auth_token=${CRYPTOPANIC_API_KEY}&public=true&kind=news`;

    // Fetch from API
    const response = await axios.get(url, {
      timeout: 10000,
    });

    // Transform data
    const news = response.data.results.map((item, index) => ({
      id: `news-${item.id}`,
      title: item.title,
      url: item.url,
      source: item.source?.title || "CryptoPanic",
      publishedAt: item.published_at,
      votes: item.votes?.positive || 0,
      domain: item.domain || "cryptopanic.com",
    }));

    // Update cache
    newsCache = {
      data: news,
      timestamp: Date.now(),
    };

    return news.slice(0, limit);
  } catch (error) {
    console.error("CryptoPanic API error:", error.message);
    
    // Fallback to static news if API fails
    return getStaticNews(limit);
  }
}

/**
 * Static fallback news
 */
function getStaticNews(limit = 10) {
  const staticNews = [
    {
      id: "news-static-1",
      title: "Bitcoin Reaches New Milestone",
      url: "https://cryptopanic.com",
      source: "CryptoPanic",
      publishedAt: new Date().toISOString(),
      votes: 0,
      domain: "cryptopanic.com",
    },
    {
      id: "news-static-2",
      title: "Ethereum Network Activity Surges",
      url: "https://cryptopanic.com",
      source: "CryptoPanic",
      publishedAt: new Date().toISOString(),
      votes: 0,
      domain: "cryptopanic.com",
    },
    {
      id: "news-static-3",
      title: "DeFi Protocols See Record TVL",
      url: "https://cryptopanic.com",
      source: "CryptoPanic",
      publishedAt: new Date().toISOString(),
      votes: 0,
      domain: "cryptopanic.com",
    },
  ];

  return staticNews.slice(0, limit);
}

module.exports = { getCryptoNews };

