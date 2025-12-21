const axios = require("axios");

const CRYPTOPANIC_API_URL = "https://cryptopanic.com/api/developer/v2/posts/";
const CRYPTOPANIC_API_KEY = process.env.CRYPTOPANIC_API_KEY;

// Cache for news (10 minutes)
let newsCache = null;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

/**
 * Get latest crypto news from CryptoPanic API
 * Includes caching for 10 minutes and static fallback if API fails
 * @param {number} limit - Number of news items to return (default: 10)
 * @returns {Promise<Array>} Array of news item objects with id, title, url, source, publishedAt, votes, domain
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
    const news = response.data.results.map((item, index) => {
      // CryptoPanic API v2 Developer tier doesn't include source URL in response
      // Since user can find news by searching, use a search URL with the title
      // This will at least get them to CryptoPanic where they can find the article
      const searchQuery = encodeURIComponent(item.title);
      const finalUrl = `https://cryptopanic.com/?q=${searchQuery}`;
      
      return {
        id: `news-${item.id}`,
        title: item.title,
        url: finalUrl,
        source: item.source?.title || "CryptoPanic",
        publishedAt: item.published_at,
        votes: item.votes?.positive || 0,
        domain: item.domain || "cryptopanic.com",
      };
    });

    // Update cache
    newsCache = {
      data: news,
      timestamp: Date.now(),
    };

    return news;
  } catch (error) {
    // Log error details only if API key is configured (to avoid noise during development)
    if (CRYPTOPANIC_API_KEY && error.response?.status !== 404) {
      console.error("CryptoPanic API error:", error.response?.status || error.message);
    }
    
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

