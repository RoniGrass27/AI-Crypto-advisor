---
name: React Frontend Implementation
overview: Build a complete React frontend for the Crypto Advisor dashboard with authentication, onboarding flow, daily dashboard with personalized content, and feedback system. Uses Tailwind CSS for modern, responsive UI.
todos:
  - id: setup-project
    content: Initialize React project with Vite, install dependencies (React Router, Axios, Tailwind CSS), and configure build tools
    status: completed
  - id: auth-context
    content: Create AuthContext for managing authentication state, JWT token storage, and auth functions (login, signup, logout)
    status: completed
    dependencies:
      - setup-project
  - id: api-service
    content: Create API service layer with Axios instance, JWT interceptor, and methods for all backend endpoints
    status: completed
    dependencies:
      - setup-project
  - id: auth-components
    content: Build LoginForm and SignupForm components with validation and error handling
    status: completed
    dependencies:
      - auth-context
      - api-service
  - id: onboarding-flow
    content: Create multi-step onboarding form with crypto assets selector, investor type selector, and content types selector
    status: completed
    dependencies:
      - auth-context
      - api-service
  - id: dashboard-layout
    content: Build main Dashboard component with responsive grid layout and data fetching logic
    status: completed
    dependencies:
      - auth-context
      - api-service
  - id: dashboard-sections
    content: Create NewsSection, PricesSection, InsightSection, and MemeSection components to display dashboard content
    status: completed
    dependencies:
      - dashboard-layout
  - id: feedback-system
    content: Implement FeedbackButtons component with optimistic UI updates and integrate into all dashboard sections
    status: completed
    dependencies:
      - dashboard-sections
      - api-service
  - id: routing-setup
    content: Set up React Router with protected routes, navigation, and redirect logic based on auth/onboarding status
    status: completed
    dependencies:
      - auth-components
      - onboarding-flow
      - dashboard-layout
  - id: ui-styling
    content: Apply Tailwind CSS styling throughout the app for modern, responsive design with loading states and error handling
    status: completed
    dependencies:
      - auth-components
      - onboarding-flow
      - dashboard-sections
  - id: deployment-setup
    content: Deploy frontend to Vercel and backend to Render, configure environment variables, update CORS settings, and test production deployment
    status: completed
    dependencies:
      - routing-setup
      - ui-styling
---

# React Frontend Implementation Plan

## Project Structure

The frontend will be created as a sibling folder to the backend: `crypto-advisor-frontend/`

```javascript
crypto-advisor-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginForm.jsx
│   │   │   └── SignupForm.jsx
│   │   ├── onboarding/
│   │   │   ├── OnboardingStep.jsx
│   │   │   ├── CryptoAssetsSelector.jsx
│   │   │   ├── InvestorTypeSelector.jsx
│   │   │   └── ContentTypesSelector.jsx
│   │   ├── dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── NewsSection.jsx
│   │   │   ├── PricesSection.jsx
│   │   │   ├── InsightSection.jsx
│   │   │   ├── MemeSection.jsx
│   │   │   └── FeedbackButtons.jsx
│   │   └── common/
│   │       ├── LoadingSpinner.jsx
│   │       ├── ErrorMessage.jsx
│   │       └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── constants.js
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── .env
```



## Implementation Steps

### 1. Project Setup

**Create React app with Vite** (faster than CRA)

- Initialize with `npm create vite@latest`
- Install dependencies: React Router, Axios, Tailwind CSS
- Configure Tailwind CSS with PostCSS
- Set up environment variables for API URL

**Key files:**

- `package.json` - Dependencies and scripts
- `tailwind.config.js` - Tailwind configuration
- `.env` - API base URL (default: `http://localhost:3001`)

### 2. Authentication System

**AuthContext** (`src/context/AuthContext.jsx`)

- Manage authentication state (user, token, isAuthenticated)
- Store JWT token in localStorage
- Provide login, signup, logout functions
- Auto-check onboarding status on mount

**Auth Components:**

- `LoginForm.jsx` - Email/password login form with validation
- `SignupForm.jsx` - Email/name/password registration form
- Handle API errors and display user-friendly messages
- Redirect to dashboard after successful auth

**API Service** (`src/services/api.js`)

- Axios instance with base URL configuration
- Interceptor to add JWT token to requests
- Handle 401 errors (auto-logout on token expiry)
- API methods: `login()`, `signup()`, `getDashboard()`, `submitFeedback()`, etc.

### 3. Onboarding Flow

**Onboarding Component** (`src/components/onboarding/OnboardingStep.jsx`)

- Multi-step form with progress indicator
- Step 1: Crypto Assets Selection
- Multi-select checkboxes for popular coins (Bitcoin, Ethereum, Solana, etc.)
- At least one selection required
- Step 2: Investor Type Selection
- Radio buttons: HODler, Day Trader, NFT Collector, DeFi Enthusiast, Other
- Step 3: Content Types Selection
- Multi-select: Market News, Charts, Social, Fun
- At least one selection required
- Submit button saves preferences via `POST /api/onboarding`
- Redirect to dashboard after completion

**Validation:**

- Client-side validation before submission
- Error handling for API failures
- Loading states during submission

### 4. Dashboard Page

**Main Dashboard** (`src/components/dashboard/Dashboard.jsx`)

- Protected route (requires authentication and completed onboarding)
- Fetch dashboard data on mount via `GET /api/dashboard`
- Display 4 sections in a responsive grid layout:

1. Market News (if user selected "Market News")
2. Coin Prices/Charts (if user selected "Charts")
3. AI Insight (always shown)
4. Fun Crypto Meme (if user selected "Fun")

- Loading spinner while fetching
- Error handling with retry option
- Refresh button to reload content

**Section Components:NewsSection** (`src/components/dashboard/NewsSection.jsx`)

- Display list of news articles from CryptoPanic
- Each item: title, source, published date, external link
- Feedback buttons (thumbs up/down) for each article
- Card-based layout with hover effects

**PricesSection** (`src/components/dashboard/PricesSection.jsx`)

- Table or card grid showing coin prices
- Display: coin name, current price, 24h change (color-coded: green/red)
- Optional: market cap, volume
- Price change indicators with up/down arrows
- Feedback buttons for the entire section

**InsightSection** (`src/components/dashboard/InsightSection.jsx`)

- Display AI-generated insight in a prominent card
- Show investor type context
- Timestamp of when insight was generated
- Feedback buttons for the insight

**MemeSection** (`src/components/dashboard/MemeSection.jsx`)

- Display meme image with title
- Link to source (Reddit)
- Feedback buttons for the meme
- Responsive image container

**FeedbackButtons** (`src/components/dashboard/FeedbackButtons.jsx`)

- Reusable component for thumbs up/down
- Track which vote is active (highlight selected)
- Submit feedback via `POST /api/feedback`
- Optimistic UI updates
- Handle: `contentType` (news/prices/insight/meme), `contentId`, `vote` (up/down)

### 5. Routing & Navigation

**App.jsx**

- Set up React Router with routes:
- `/` - Redirect to login or dashboard based on auth
- `/login` - Login page
- `/signup` - Signup page
- `/onboarding` - Onboarding flow (protected, redirect if completed)
- `/dashboard` - Main dashboard (protected, redirect to onboarding if not completed)
- ProtectedRoute wrapper component
- Navigation bar (if needed) with logout button

**Route Protection Logic:**

- Check authentication status
- Check onboarding completion status
- Redirect appropriately:
- Unauthenticated → `/login`
- Authenticated but no onboarding → `/onboarding`
- Authenticated + onboarding → `/dashboard`

### 6. UI/UX Design

**Tailwind CSS Styling:**

- Modern, clean design with crypto-themed colors
- Responsive design (mobile-first)
- Dark mode support (optional, can be added later)
- Smooth transitions and hover effects
- Loading states and skeleton screens
- Error states with clear messages

**Design Principles:**

- Card-based layout for content sections
- Consistent spacing and typography
- Color-coded price changes (green for positive, red for negative)
- Accessible form inputs with labels
- Clear call-to-action buttons

### 7. Error Handling & Loading States

**Common Components:**

- `LoadingSpinner.jsx` - Reusable loading indicator
- `ErrorMessage.jsx` - Consistent error display
- Handle network errors gracefully
- Show user-friendly error messages
- Retry mechanisms for failed API calls

### 8. Constants & Configuration

**Constants** (`src/utils/constants.js`)

- Investor types array
- Content types array
- Popular crypto assets list
- API endpoints
- Validation rules

## Data Flow

```mermaid
graph TD
    A[User Opens App] --> B{Authenticated?}
    B -->|No| C[Login/Signup]
    B -->|Yes| D{Onboarding Complete?}
    D -->|No| E[Onboarding Flow]
    D -->|Yes| F[Dashboard]
    C --> G[AuthContext Updates]
    E --> H[Save Preferences]
    F --> I[Fetch Dashboard Data]
    I --> J[Display Sections]
    J --> K[User Interacts]
    K --> L[Submit Feedback]
    L --> M[Update UI Optimistically]
```



## API Integration Points

1. **POST /api/auth/signup** - User registration
2. **POST /api/auth/login** - User authentication
3. **GET /api/onboarding** - Check onboarding status
4. **POST /api/onboarding** - Save user preferences
5. **GET /api/dashboard** - Fetch daily dashboard content
6. **POST /api/feedback** - Submit thumbs up/down votes

## Key Features

- JWT token stored in localStorage
- Automatic token refresh handling
- Protected routes with redirects
- Optimistic UI updates for feedback
- Responsive design for all screen sizes
- Error boundaries for graceful error handling
- Loading states for better UX

## Testing Considerations

- Test authentication flow (signup → login → dashboard)
- Test onboarding completion and validation
- Test dashboard content loading
- Test feedback submission
- Test route protection and redirects
- Test error handling scenarios

## Deployment

### Frontend Deployment (Vercel)

**Prerequisites:**

- GitHub repository with frontend code
- Vercel account (free tier available)

**Steps:**

1. **Prepare for Deployment:**

- Create `vercel.json` configuration file (optional, for custom settings)
- Ensure `.env` file has production API URL (or use Vercel environment variables)
- Update `package.json` with build script: `"build": "vite build"`
- Add `.vercelignore` if needed

2. **Deploy via Vercel Dashboard:**

- Go to [vercel.com](https://vercel.com) and sign in
- Click "New Project"
- Import your GitHub repository
- Select the frontend folder (or root if frontend is in root)
- Configure build settings:
    - Framework Preset: Vite
    - Build Command: `npm run build`
    - Output Directory: `dist`
    - Install Command: `npm install`
- Add environment variables:
    - `VITE_API_URL` - Your Render backend URL (e.g., `https://crypto-advisor-backend.onrender.com`)
- Click "Deploy"

3. **Deploy via Vercel CLI (Alternative):**
   ```bash
         npm install -g vercel
         cd crypto-advisor-frontend
         vercel login
         vercel --prod
   ```




4. **Post-Deployment:**

- Update CORS settings in backend to allow Vercel domain
- Test all functionality on production URL
- Set up custom domain (optional)

**Files to Create:**

- `vercel.json` (optional) - Vercel configuration
- `.env.production` - Production environment variables template

### Backend Deployment (Render)

**Prerequisites:**

- GitHub repository with backend code
- Render account (free tier available)
- MongoDB Atlas account (free tier) or Render's MongoDB service

**Steps:**

1. **Prepare Backend for Deployment:**

- Create `render.yaml` or use Render dashboard configuration
- Ensure all environment variables are documented in `.env.example`
- Update CORS settings to allow frontend domain
- Add health check endpoint (already exists: `GET /`)

2. **Set Up MongoDB:**

- Option A: MongoDB Atlas (Recommended)
    - Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
    - Create free cluster
    - Get connection string
    - Add IP whitelist (0.0.0.0/0 for Render)
- Option B: Render MongoDB (if available)
    - Create MongoDB service in Render dashboard

3. **Deploy Backend on Render:**

- Go to [render.com](https://render.com) and sign in
- Click "New +" → "Web Service"
- Connect your GitHub repository
- Configure service:
    - Name: `crypto-advisor-backend`
    - Environment: Node
    - Build Command: `npm install`
    - Start Command: `npm start`
    - Plan: Free (or paid if needed)
- Add Environment Variables:
    - `MONGO_URI` - MongoDB connection string
    - `JWT_SECRET` - Random secret string for JWT signing
    - `PORT` - 10000 (Render default, or auto-assigned)
    - `COINGECKO_API_URL` - `https://api.coingecko.com/api/v3`
    - `CRYPTOPANIC_API_KEY` - Your CryptoPanic API key
    - `OPENROUTER_API_KEY` - Your OpenRouter API key
    - `APP_URL` - Your Vercel frontend URL
    - `NODE_ENV` - `production`
- Click "Create Web Service"

4. **Update CORS in Backend:**

- Ensure `index.js` allows your Vercel frontend URL:
     ```javascript
               app.use(cors({
                 origin: process.env.FRONTEND_URL || 'http://localhost:3000',
                 credentials: true
               }));
     ```




5. **Post-Deployment:**

- Test backend health endpoint
- Test all API endpoints
- Update frontend `.env` with Render backend URL
- Monitor logs in Render dashboard

**Files to Create/Update:**

- `render.yaml` (optional) - Render service configuration
- Update `index.js` CORS configuration for production
- `.env.example` - Document all required environment variables

### Deployment Checklist

**Backend (Render):**

- [ ] MongoDB database set up and accessible
- [ ] All environment variables configured in Render
- [ ] CORS updated to allow frontend domain
- [ ] Health check endpoint working
- [ ] All API endpoints tested
- [ ] Backend URL obtained and documented

**Frontend (Vercel):**

- [ ] Environment variables set in Vercel (especially `VITE_API_URL`)
- [ ] Build completes successfully
- [ ] Frontend URL obtained
- [ ] All routes working
- [ ] API calls pointing to production backend
- [ ] Authentication flow tested
- [ ] Dashboard loads correctly

**Integration:**

- [ ] Frontend can communicate with backend
- [ ] CORS errors resolved
- [ ] Authentication working end-to-end
- [ ] All features tested in production
- [ ] Error handling works correctly

### Environment Variables Summary

**Frontend (.env in Vercel):**

```javascript
VITE_API_URL=https://crypto-advisor-backend.onrender.com
```

**Backend (Environment Variables in Render):**

```javascript
MONGO_URI=mongodb+srv://...
JWT_SECRET=your-secret-key-here
PORT=10000
COINGECKO_API_URL=https://api.coingecko.com/api/v3
CRYPTOPANIC_API_KEY=your-key
OPENROUTER_API_KEY=your-key
APP_URL=https://your-frontend.vercel.app
NODE_ENV=production
FRONTEND_URL=https://your-frontend.vercel.app
```



### Troubleshooting Deployment

**Common Issues:**

1. **CORS Errors:** Update backend CORS to include Vercel domain
2. **Environment Variables:** Ensure all are set correctly in both platforms
3. **Build Failures:** Check build logs, ensure all dependencies are in package.json