# Quick Setup Guide

Follow these steps to get the application running quickly.

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone https://github.com/RoniGrass27/AI-Crypto-advisor.git
cd AI-Crypto-advisor
```

### 2. Backend Setup (5 minutes)

```bash
# Navigate to server folder
cd server

# Install dependencies
npm install

# Create .env file (copy the template below)
# Windows (PowerShell):
Copy-Item .env.example .env
# Or create manually: create a file named .env

# Edit .env and add your MongoDB URI and JWT_SECRET
# Minimum required:
# MONGO_URI=mongodb://localhost:27017/crypto-advisor
# JWT_SECRET=your-secret-key-here

# Start the server
npm run dev
```

**Expected output:** `MongoDB connected` and `Server running on port 3001`

### 3. Frontend Setup (5 minutes)

The frontend is in a **separate folder/repository**. Navigate to your frontend directory:

```bash
# Navigate to your frontend folder (separate location)
cd ../crypto-advisor-frontend
# OR navigate to wherever your frontend folder is located

# Install dependencies
npm install

# Create .env file
# Add: VITE_API_URL=http://localhost:3001

# Start the frontend
npm run dev
```

### 4. Verify Everything Works

1. **Backend:** Open `http://localhost:3001` in browser
   - Should see: "Crypto Advisor API is running"

2. **Frontend:** Open `http://localhost:5173` in browser
   - Should see the login/signup page

3. **Test the flow:**
   - Sign up with a new email
   - Complete onboarding
   - View dashboard

## Minimum .env Files

### Backend (`server/.env`)
```env
MONGO_URI=mongodb://localhost:27017/crypto-advisor
JWT_SECRET=change-this-to-a-random-secret-key
```

### Frontend (`.env` in frontend root)
```env
VITE_API_URL=http://localhost:3001
```

## Common Issues

### "MongoDB connection error"
- **Solution:** Make sure MongoDB is running
- **Local MongoDB:** Start MongoDB service
- **MongoDB Atlas:** Use connection string from Atlas dashboard

### "Port 3001 already in use"
- **Solution:** Change PORT in `server/.env` to another port (e.g., 3002)
- **Also update:** Frontend `VITE_API_URL` to match

### "Cannot find module"
- **Solution:** Run `npm install` in the respective folder (server or frontend)

### Frontend shows "Network Error"
- **Solution:** 
  1. Verify backend is running
  2. Check `VITE_API_URL` in frontend `.env` matches backend URL
  3. Check browser console for CORS errors

## Need Help?

See the main [README.md](./README.md) for detailed documentation.

