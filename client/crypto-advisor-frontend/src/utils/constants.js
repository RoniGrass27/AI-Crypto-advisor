// Investor types
export const INVESTOR_TYPES = [
  'HODler',
  'Day Trader',
  'NFT Collector'
];

// Content types
export const CONTENT_TYPES = [
  'Market News',
  'Charts',
  'Social',
  'Fun'
];

// Popular crypto assets
export const CRYPTO_ASSETS = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'solana', name: 'Solana', symbol: 'SOL' },
  { id: 'cardano', name: 'Cardano', symbol: 'ADA' },
  { id: 'polkadot', name: 'Polkadot', symbol: 'DOT' },
  { id: 'ripple', name: 'Ripple', symbol: 'XRP' },
  { id: 'binancecoin', name: 'Binance Coin', symbol: 'BNB' },
  { id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE' },
  { id: 'usd-coin', name: 'USD Coin', symbol: 'USDC' },
  { id: 'chainlink', name: 'Chainlink', symbol: 'LINK' },
];

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: '/api/auth/signup',
    LOGIN: '/api/auth/login',
  },
  ONBOARDING: {
    GET: '/api/onboarding',
    POST: '/api/onboarding',
  },
  DASHBOARD: {
    GET: '/api/dashboard',
  },
  FEEDBACK: {
    POST: '/api/feedback',
    GET: '/api/feedback',
  },
};

// Validation rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

