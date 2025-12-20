---
name: Crypto Advisor Backend Implementation
overview: Complete the backend API for the AI Crypto Advisor dashboard, including authentication, onboarding, daily dashboard content, and feedback systems with integrations to CoinGecko, CryptoPanic, OpenRouter, and meme APIs.
todos:
  - id: create-models
    content: "Create database models: User, UserPreferences, and Feedback with Mongoose schemas"
    status: completed
  - id: auth-middleware
    content: Implement JWT authentication middleware to protect routes
    status: completed
    dependencies:
      - create-models
  - id: auth-routes
    content: Create authentication routes (signup and login) with password hashing
    status: completed
    dependencies:
      - create-models
  - id: onboarding-routes
    content: Create onboarding route to save user preferences (cryptoAssets, investorType, contentTypes)
    status: completed
    dependencies:
      - create-models
      - auth-middleware
  - id: external-services
    content: "Implement external API services: CoinGecko, CryptoPanic, OpenRouter, and Meme service"
    status: completed
  - id: dashboard-routes
    content: Create dashboard route that aggregates content from all services and returns personalized daily content
    status: completed
    dependencies:
      - external-services
      - auth-middleware
      - onboarding-routes
  - id: feedback-routes
    content: Create feedback route to store thumbs up/down votes for dashboard content
    status: completed
    dependencies:
      - create-models
      - auth-middleware
  - id: error-handling
    content: Add centralized error handling middleware and input validation
    status: completed
  - id: env-setup
    content: Create .env.example file with all required environment variables
    status: completed
---

# Crypto Advisor Backend Implementation Plan

## Current State

- Basic Express server setup with MongoDB connection
- Dependencies installed: Express, Mongoose, JWT, bcrypt, CORS
- Empty directories for routes, models, and middleware

## Architecture Overview

```javascript
User Request → Routes → Middleware (Auth) → Controllers → Services (APIs) → Database
```



## Implementation Steps

### 1. Database Models (`models/`)

**User Model** (`models/User.js`)

- Fields: email, name, password (hashed), createdAt, updatedAt
- Methods: password hashing/verification

**UserPreferences Model** (`models/UserPreferences.js`)

- Fields: userId (ref to User), cryptoAssets (array), investorType (string), contentTypes (array), completedOnboarding (boolean)

**Feedback Model** (`models/Feedback.js`)

- Fields: userId (ref to User), contentType (enum: 'news', 'prices', 'insight', 'meme'), contentId (string), vote (enum: 'up', 'down'), timestamp

### 2. Authentication System

**Auth Routes** (`routes/auth.js`)

- `POST /api/auth/signup` - Register new user (email, name, password)
- `POST /api/auth/login` - Login user (email, password) → returns JWT token

**Auth Middleware** (`middleware/auth.js`)

- Verify JWT token from Authorization header
- Attach user to request object

### 3. Onboarding System

**Onboarding Routes** (`routes/onboarding.js`)

- `POST /api/onboarding` - Save user preferences (protected route)
- Request body: cryptoAssets, investorType, contentTypes
- Updates UserPreferences model
- Sets completedOnboarding to true

### 4. External API Services (`services/`)

**CoinGecko Service** (`services/coinGecko.js`)

- Fetch coin prices based on user's preferred cryptoAssets
- Cache results to avoid rate limiting

**CryptoPanic Service** (`services/cryptoPanic.js`)

- Fetch latest crypto news
- Handle API errors gracefully

**OpenRouter Service** (`services/openRouter.js`)

- Generate daily AI insight based on:
- User's investor type
- Preferred crypto assets
- Current market data
- Cache insights per day to avoid excessive API calls

**Meme Service** (`services/meme.js`)

- Fetch crypto memes (Reddit API or static JSON fallback)
- Rotate memes daily

### 5. Dashboard API

**Dashboard Routes** (`routes/dashboard.js`)

- `GET /api/dashboard` - Get daily dashboard content (protected route)
- Returns 4 sections:

    1. Market News (from CryptoPanic)
    2. Coin Prices (from CoinGecko, filtered by user preferences)
    3. AI Insight (from OpenRouter, personalized)
    4. Fun Crypto Meme

- Each item includes a unique contentId for feedback tracking

### 6. Feedback System

**Feedback Routes** (`routes/feedback.js`)

- `POST /api/feedback` - Submit thumbs up/down (protected route)
- Request body: contentType, contentId, vote
- Stores feedback in database for future ML improvements

### 7. Environment Variables

Create `.env.example` with:

- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT signing
- `COINGECKO_API_URL` - CoinGecko API endpoint
- `CRYPTOPANIC_API_KEY` - CryptoPanic API key
- `OPENROUTER_API_KEY` - OpenRouter API key
- `PORT` - Server port (default: 3001)

### 8. Error Handling & Validation

- Centralized error handler middleware
- Input validation for all routes
- Proper HTTP status codes

### 9. File Structure

```javascript
crypto-advisor-backend/
├── index.js (main server file)
├── models/
│   ├── User.js
│   ├── UserPreferences.js
│   └── Feedback.js
├── routes/
│   ├── auth.js
│   ├── onboarding.js
│   ├── dashboard.js
│   └── feedback.js
├── middleware/
│   └── auth.js
├── services/
│   ├── coinGecko.js
│   ├── cryptoPanic.js
│   ├── openRouter.js
│   └── meme.js
├── utils/
│   └── errorHandler.js
└── .env (not in git)
```



## Key Implementation Details

1. **JWT Authentication**: Token expires after 24 hours, stored in Authorization header as `Bearer <token>`
2. **Onboarding Flow**: Check `completedOnboarding` flag - if false, frontend should redirect to onboarding
3. **Daily Content Caching**: Cache AI insights and memes per day to reduce API calls and costs
4. **Error Handling**: All external API calls should have try-catch with fallbacks where possible
5. **Feedback Storage**: Store all feedback with timestamps for future ML model training analysis

## Testing Considerations

- Test authentication flow (signup → login → protected routes)
- Test onboarding completion
- Test dashboard content retrieval
- Test feedback submission
- Handle API failures gracefully