const axios = require("axios");

// Static meme data (fallback)
const staticMemes = [
  {
    id: "meme-1",
    title: "HODL Strong",
    url: "https://i.redd.it/hodl-strong-meme.jpg",
    imageUrl: "https://via.placeholder.com/400x300?text=HODL+Strong",
  },
  {
    id: "meme-2",
    title: "To the Moon",
    url: "https://i.redd.it/to-the-moon.jpg",
    imageUrl: "https://via.placeholder.com/400x300?text=To+the+Moon",
  },
  {
    id: "meme-3",
    title: "Diamond Hands",
    url: "https://i.redd.it/diamond-hands.jpg",
    imageUrl: "https://via.placeholder.com/400x300?text=Diamond+Hands",
  },
  {
    id: "meme-4",
    title: "Buy the Dip",
    url: "https://i.redd.it/buy-the-dip.jpg",
    imageUrl: "https://via.placeholder.com/400x300?text=Buy+the+Dip",
  },
  {
    id: "meme-5",
    title: "When Lambo?",
    url: "https://i.redd.it/when-lambo.jpg",
    imageUrl: "https://via.placeholder.com/400x300?text=When+Lambo%3F",
  },
];

// Cache for daily meme (24 hours)
let memeCache = null;
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Get a random crypto meme from Reddit or static fallback
 * Memes are cached for 24 hours (daily rotation)
 * Attempts to fetch from Reddit API, falls back to static memes if unavailable
 * @returns {Promise<Object>} Meme object with id, title, url, imageUrl
 */
async function getCryptoMeme() {
  try {
    // Check cache
    if (memeCache && Date.now() - memeCache.timestamp < CACHE_DURATION) {
      return memeCache.data;
    }

    // Try to fetch from Reddit API (r/cryptomemes or r/cryptocurrencymemes)
    try {
      const subreddits = ["cryptomemes", "cryptocurrencymemes", "BitcoinMemes"];
      const randomSubreddit = subreddits[Math.floor(Math.random() * subreddits.length)];
      
      const response = await axios.get(
        `https://www.reddit.com/r/${randomSubreddit}/hot.json?limit=10`,
        {
          timeout: 10000,
        }
      );

      // Filter for image posts
      const imagePosts = response.data.data.children
        .filter(
          (post) =>
            post.data.post_hint === "image" &&
            !post.data.over_18 &&
            post.data.url &&
            (post.data.url.endsWith(".jpg") ||
              post.data.url.endsWith(".png") ||
              post.data.url.endsWith(".gif") ||
              post.data.url.includes("i.redd.it") ||
              post.data.url.includes("imgur.com"))
        )
        .map((post) => ({
          id: `meme-reddit-${post.data.id}`,
          title: post.data.title,
          url: `https://reddit.com${post.data.permalink}`,
          imageUrl: post.data.url,
        }));

      if (imagePosts.length > 0) {
        // Select random meme
        const randomMeme = imagePosts[Math.floor(Math.random() * imagePosts.length)];
        
        // Update cache
        memeCache = {
          data: randomMeme,
          timestamp: Date.now(),
        };

        return randomMeme;
      }
    } catch (redditError) {
      console.log("Reddit API unavailable, using static memes");
    }

    // Fallback to static memes
    const today = new Date().getDate();
    const selectedMeme = staticMemes[today % staticMemes.length];
    
    // Update cache
    memeCache = {
      data: selectedMeme,
      timestamp: Date.now(),
    };

    return selectedMeme;
  } catch (error) {
    console.error("Meme service error:", error.message);
    
    // Ultimate fallback
    return staticMemes[0];
  }
}

module.exports = { getCryptoMeme };

