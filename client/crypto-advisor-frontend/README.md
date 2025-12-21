# Crypto Advisor Frontend

A React-based frontend for the AI Crypto Advisor dashboard application. This application provides a personalized crypto investment dashboard with AI-curated content, market news, coin prices, and fun memes.

## Features

- **Authentication**: User signup and login with JWT tokens
- **Onboarding**: Multi-step onboarding flow to personalize user preferences
- **Dashboard**: Personalized daily dashboard with:
  - Market News (from CryptoPanic API)
  - Coin Prices (from CoinGecko API)
  - AI Insights (from OpenRouter)
  - Fun Crypto Memes
- **Feedback System**: Thumbs up/down voting for content improvement
- **Responsive Design**: Modern UI with Tailwind CSS

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Backend API running (see backend README)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:3001
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port Vite assigns).

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── auth/          # Login and signup forms
│   ├── onboarding/    # Onboarding flow components
│   ├── dashboard/     # Dashboard sections
│   └── common/        # Reusable components
├── context/           # React context (AuthContext)
├── services/          # API service layer
├── utils/             # Constants and utilities
├── App.jsx            # Main app component with routing
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: `http://localhost:3001`)

## Deployment

See the main plan document for deployment instructions to Vercel.

## License

ISC

