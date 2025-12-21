# AI Crypto Advisor - Full Stack Application

A full-stack cryptocurrency advisory application with AI-powered insights, personalized dashboards, and real-time market data.

## ⚡ Quick Start (TL;DR)

**Backend:**
```bash
cd server
npm install
# Create .env with MONGO_URI and JWT_SECRET
npm run dev
```

**Frontend:**
```bash
cd client
npm install
# Create .env with VITE_API_URL=http://localhost:3001
npm run dev
```

**That's it!** Backend runs on `http://localhost:3001`, Frontend on `http://localhost:5173`

📖 **For detailed setup:** See [SETUP.md](./SETUP.md)

---

## 🏗️ Architecture Overview

This project consists of **two separate applications** that work together:

1. **Backend (Server)** - Node.js/Express API server
2. **Frontend (Client)** - React/Vite web application

### Project Structure

This is a **monorepo** containing both frontend and backend in one repository. Both applications run independently but communicate via REST API.

```
AI-Crypto-advisor/          # Main Repository
├── server/                 # Backend API (Node.js/Express)
│   ├── index.js           # Server entry point
│   ├── routes/            # API routes
│   ├── models/            # MongoDB models
│   ├── services/          # External API integrations
│   └── middleware/        # Auth & validation
│
└── client/                # Frontend (React/Vite)
    ├── src/               # React application source
    │   ├── components/    # React components
    │   ├── services/      # API service layer
    │   └── ...
    ├── package.json
    └── vite.config.js
```

**Architecture:**
- **Backend**: `server/` folder - Node.js/Express API server
- **Frontend**: `client/` folder - React/Vite application
- **Communication**: Frontend communicates with backend via REST API

---

## 🚀 Quick Start Guide

### Prerequisites

- **Node.js** 16+ and **npm**
- **MongoDB** instance (local or MongoDB Atlas)
- **API Keys** (see Environment Variables section)

---

## 📦 Backend Setup

### 1. Navigate to the server directory

```bash
cd server
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

Create a `.env` file in the `server` directory with the following variables:

```env
# Required
MONGO_URI=mongodb://localhost:27017/crypto-advisor
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/crypto-advisor

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Optional (with defaults)
PORT=3001
FRONTEND_URL=http://localhost:5173
APP_URL=http://localhost:3001

# API Keys (get these from respective services)
OPENROUTER_API_KEY=your-openrouter-api-key
CRYPTOPANIC_API_KEY=your-cryptopanic-api-key
COINGECKO_API_URL=https://api.coingecko.com/api/v3
```

### 4. Start the backend server

```bash
npm run dev
```

The backend API will be available at `http://localhost:3001`

**Verify it's running:** Visit `http://localhost:3001` - you should see "Crypto Advisor API is running"

---

## 🎨 Frontend Setup

The frontend is in the `client/` folder of this repository.

### 1. Navigate to the client directory

```bash
cd client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:3001
```

### 4. Start the frontend development server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or the port Vite assigns)

---

## 🎯 Running the Complete Application

**Important:** Both backend and frontend run as **separate processes**. They are independent applications that communicate via HTTP API.

### Option 1: Two Terminal Windows (Recommended)

**Terminal 1 - Backend:**
```bash
cd server
npm install          # First time only
npm run dev          # Starts backend on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
cd client
npm install          # First time only
npm run dev          # Starts frontend on http://localhost:5173
```

**How they work together:**
- Backend runs on port 3001 and serves API endpoints
- Frontend runs on port 5173 and makes HTTP requests to the backend
- When you open `http://localhost:5173` in your browser, the frontend code runs in the browser and calls `http://localhost:3001/api/*` for data

### Option 2: Using npm scripts (if configured)

If you have a root `package.json` with scripts to run both, you can use:
```bash
npm run dev:all
```

---

## 📋 What Each Part Does

### Backend (`server/`)
- **Authentication**: User signup/login with JWT tokens
- **User Preferences**: Stores onboarding data (crypto assets, investor type, content preferences)
- **Dashboard API**: Fetches and aggregates:
  - Market news from CryptoPanic API
  - Coin prices from CoinGecko API
  - AI insights from OpenRouter API
  - Crypto memes from Reddit API
- **Feedback System**: Stores user feedback (thumbs up/down) for content

### Frontend (`client/`)
- **User Interface**: React-based dashboard
- **Authentication UI**: Login/signup forms
- **Onboarding Flow**: Multi-step preference collection
- **Dashboard**: Displays personalized content
- **Feedback UI**: Thumbs up/down buttons

---

## 🔧 Environment Variables Reference

### Backend (`.env` in `server/` folder)

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `MONGO_URI` | ✅ Yes | MongoDB connection string | - |
| `JWT_SECRET` | ✅ Yes | Secret for JWT token signing | - |
| `PORT` | No | Server port | `3001` |
| `FRONTEND_URL` | No | Frontend URL for CORS | `http://localhost:5173` |
| `OPENROUTER_API_KEY` | No | OpenRouter API key for AI | - |
| `CRYPTOPANIC_API_KEY` | No | CryptoPanic API key | - |
| `COINGECKO_API_URL` | No | CoinGecko API URL | `https://api.coingecko.com/api/v3` |
| `APP_URL` | No | Application base URL | `http://localhost:3001` |

### Frontend (`.env` in frontend root)

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `VITE_API_URL` | No | Backend API URL | `http://localhost:3001` |

---

## 📡 API Endpoints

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

---

## 🧪 Testing the Setup

1. **Backend Health Check:**
   ```bash
   curl http://localhost:3001
   # Should return: "Crypto Advisor API is running"
   ```

2. **Frontend:**
   - Open `http://localhost:5173` in your browser
   - You should see the login/signup page

3. **Full Flow:**
   - Sign up a new user
   - Complete onboarding
   - View personalized dashboard

---

## 🐛 Troubleshooting

### Backend won't start
- ✅ Check MongoDB is running and `MONGO_URI` is correct
- ✅ Verify all required environment variables are set
- ✅ Check if port 3001 is already in use

### Frontend can't connect to backend
- ✅ Verify backend is running on `http://localhost:3001`
- ✅ Check `VITE_API_URL` in frontend `.env` matches backend URL
- ✅ Check CORS settings in backend (verify `FRONTEND_URL`)

### Database connection errors
- ✅ Verify MongoDB is running
- ✅ Check `MONGO_URI` format is correct
- ✅ For MongoDB Atlas: Check IP whitelist and credentials

---

## 📚 Additional Documentation

- **Backend Details**: See `server/README.md`
- **Frontend Details**: See frontend repository README

---

## 🚢 Deployment

### Backend
- Configured for Render.com (see `render.yaml`)
- Set environment variables in deployment platform
- Update `FRONTEND_URL` to production frontend URL

### Frontend
- Can be deployed to Vercel, Netlify, or similar
- Update `VITE_API_URL` to production backend URL
- Build command: `npm run build`

---

## 📝 Notes for Interviewers/Reviewers

1. **Monorepo Structure**: This repository contains both frontend (`client/`) and backend (`server/`) in one repository. They are separate applications that run independently.

2. **No Duplication**: The `client/` folder in this repo is the actual frontend application. If you previously had a separate `crypto-advisor-frontend` folder locally, that was the same code - now it's in the repo for easy sharing.

3. **How It Works**: 
   - Backend (`server/`) runs as a Node.js process on port 3001
   - Frontend (`client/`) runs as a Vite dev server on port 5173
   - Frontend makes HTTP requests to backend API endpoints
   - They are completely separate - you can even run them on different machines

2. **Running the App**: 
   - **Backend**: `cd server && npm install && npm run dev` (runs on port 3001)
   - **Frontend**: `cd client && npm install && npm run dev` (runs on port 5173)
   - Access the app at `http://localhost:5173`

3. **Environment Setup**: 
   - Backend needs `.env` in `server/` folder with `MONGO_URI` and `JWT_SECRET`
   - Frontend needs `.env` in frontend root with `VITE_API_URL=http://localhost:3001`

4. **Database**: Requires MongoDB (local or cloud). The backend will fail to start without a valid `MONGO_URI`.

5. **API Keys**: Some features (AI insights, news) require API keys but the app will work without them (with limited functionality).

---

## 📄 License

ISC

