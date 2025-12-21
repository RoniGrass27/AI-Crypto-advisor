# Crypto Advisor Backend

Node.js/Express backend for the AI Crypto Advisor dashboard application.

## Features

- **Authentication**: JWT-based authentication with bcrypt password hashing
- **User Management**: User registration and login with email/password
- **Onboarding**: Save and retrieve user preferences for personalized content
- **Dashboard API**: Fetches personalized content including:
  - Market News (CryptoPanic API)
  - Coin Prices (CoinGecko API)
  - AI Insights (OpenRouter API)
  - Crypto Memes (Reddit API with static fallback)
- **Feedback System**: Store user feedback (thumbs up/down) for content improvement

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** with **Mongoose** - Database and ODM
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **Axios** - HTTP client for external APIs

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- MongoDB instance (local or cloud like MongoDB Atlas)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the server directory:
```env
MONGO_URI=mongodb://localhost:27017/crypto-advisor
JWT_SECRET=your-super-secret-jwt-key
PORT=3001
FRONTEND_URL=http://localhost:5173
OPENROUTER_API_KEY=your-openrouter-api-key
CRYPTOPANIC_API_KEY=your-cryptopanic-api-key
APP_URL=http://localhost:3001
```

3. Start the development server:
```bash
npm run dev
```

The server will be available at `http://localhost:3001`.

### Production Build

```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Onboarding
- `GET /api/onboarding` - Get user preferences (protected)
- `POST /api/onboarding` - Save user preferences (protected)

### Dashboard
- `GET /api/dashboard` - Get personalized dashboard content (protected)

### Feedback
- `POST /api/feedback` - Submit feedback for content (protected)
- `GET /api/feedback` - Get user's feedback history (protected)

## Project Structure

```
server/
├── index.js              # Entry point, server setup
├── middleware/
│   └── auth.js          # JWT authentication middleware
├── models/
│   ├── User.js          # User model
│   ├── UserPreferences.js # User preferences model
│   └── Feedback.js      # Feedback model
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── onboarding.js    # Onboarding routes
│   ├── dashboard.js     # Dashboard routes
│   └── feedback.js      # Feedback routes
├── services/
│   ├── coinGecko.js     # CoinGecko API service
│   ├── cryptoPanic.js   # CryptoPanic API service
│   ├── openRouter.js    # OpenRouter AI API service
│   └── meme.js          # Meme fetching service
└── utils/
    ├── errorHandler.js  # Error handling middleware
    └── validation.js    # Input validation utilities
```

## Environment Variables

- `MONGO_URI` - MongoDB connection string (required)
- `JWT_SECRET` - Secret key for JWT tokens (required)
- `PORT` - Server port (default: 3001)
- `FRONTEND_URL` - Frontend URL for CORS (default: http://localhost:5173)
- `OPENROUTER_API_KEY` - OpenRouter API key for AI insights
- `CRYPTOPANIC_API_KEY` - CryptoPanic API key for news
- `APP_URL` - Application URL for API headers
- `COINGECKO_API_URL` - CoinGecko API URL (default: public API)

## Database Models

### User
- email (unique, indexed)
- name
- password (hashed)
- timestamps

### UserPreferences
- userId (unique, indexed)
- cryptoAssets (array)
- investorType (enum: HODler, Day Trader, NFT Collector)
- contentTypes (array: Market News, Charts, Social, Fun)
- completedOnboarding (boolean)
- timestamps

### Feedback
- userId (indexed)
- contentType (enum: news, prices, insight, meme)
- contentId
- vote (enum: up, down)
- timestamps
- Index: userId + contentType + contentId (composite)

## Best Practices Implemented

1. **Input Validation**: Email format, password strength, required fields
2. **Input Sanitization**: Trimming whitespace, normalizing email addresses
3. **Error Handling**: Centralized error handling middleware
4. **Security**: JWT authentication, password hashing, CORS configuration
5. **Performance**: Database indexes, API response caching
6. **Code Organization**: Separation of concerns (routes, services, models, utils)
7. **Environment Variables**: Validation on startup

## License

ISC

