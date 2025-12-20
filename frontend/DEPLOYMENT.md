# Deployment Guide

This guide covers deploying the Crypto Advisor application to Vercel (frontend) and Render (backend).

## Prerequisites

- GitHub account with the repository
- Vercel account (free tier available)
- Render account (free tier available)
- MongoDB Atlas account (free tier available)

## Backend Deployment (Render)

### 1. Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Create a database user
4. Whitelist IP addresses: `0.0.0.0/0` (allows all IPs for Render)
5. Get your connection string (format: `mongodb+srv://username:password@cluster.mongodb.net/crypto-advisor?retryWrites=true&w=majority`)

### 2. Deploy Backend to Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `crypto-advisor-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

5. Add Environment Variables:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/crypto-advisor?retryWrites=true&w=majority
   JWT_SECRET=your-random-secret-key-here
   PORT=10000
   COINGECKO_API_URL=https://api.coingecko.com/api/v3
   CRYPTOPANIC_API_KEY=your-cryptopanic-api-key
   OPENROUTER_API_KEY=your-openrouter-api-key
   APP_URL=https://crypto-advisor-backend.onrender.com
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend.vercel.app
   ```

6. Click "Create Web Service"
7. Wait for deployment to complete
8. Note your backend URL (e.g., `https://crypto-advisor-backend.onrender.com`)

## Frontend Deployment (Vercel)

### 1. Prepare Frontend

1. Ensure your frontend code is in a GitHub repository
2. The frontend should be in a folder (e.g., `crypto-advisor-frontend/`) or at the root

### 2. Deploy to Vercel

#### Option A: Via Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: `crypto-advisor-frontend` (if frontend is in a subfolder)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

5. Add Environment Variables:
   ```
   VITE_API_URL=https://crypto-advisor-backend.onrender.com
   ```

6. Click "Deploy"
7. Wait for deployment to complete
8. Note your frontend URL (e.g., `https://crypto-advisor-frontend.vercel.app`)

#### Option B: Via Vercel CLI

```bash
cd crypto-advisor-frontend
npm install -g vercel
vercel login
vercel --prod
```

When prompted, add the environment variable:
- `VITE_API_URL`: Your Render backend URL

### 3. Update Backend CORS

After getting your Vercel frontend URL, update the `FRONTEND_URL` environment variable in Render:

1. Go to Render dashboard
2. Select your backend service
3. Go to "Environment" tab
4. Update `FRONTEND_URL` to your Vercel URL
5. Save and redeploy if needed

## Post-Deployment Checklist

### Backend
- [ ] MongoDB connection working
- [ ] Health endpoint accessible: `https://your-backend.onrender.com/`
- [ ] All API endpoints responding
- [ ] CORS configured correctly
- [ ] Environment variables set

### Frontend
- [ ] Build completes successfully
- [ ] All routes accessible
- [ ] Can sign up and log in
- [ ] Onboarding flow works
- [ ] Dashboard loads content
- [ ] Feedback buttons work
- [ ] API calls point to production backend

### Integration
- [ ] Frontend can communicate with backend
- [ ] No CORS errors in browser console
- [ ] Authentication works end-to-end
- [ ] All features functional in production

## Troubleshooting

### CORS Errors
- Ensure `FRONTEND_URL` in backend matches your Vercel URL exactly
- Check that CORS middleware is configured correctly in `index.js`

### Build Failures
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### API Errors
- Check Render logs for backend errors
- Verify all environment variables are set
- Test backend endpoints directly with Postman/curl

### Database Connection Issues
- Verify MongoDB connection string is correct
- Check IP whitelist in MongoDB Atlas
- Ensure database user has proper permissions

## Environment Variables Reference

### Backend (Render)
```
MONGO_URI=mongodb+srv://...
JWT_SECRET=random-secret-key
PORT=10000
COINGECKO_API_URL=https://api.coingecko.com/api/v3
CRYPTOPANIC_API_KEY=your-key
OPENROUTER_API_KEY=your-key
APP_URL=https://your-backend.onrender.com
NODE_ENV=production
FRONTEND_URL=https://your-frontend.vercel.app
```

### Frontend (Vercel)
```
VITE_API_URL=https://your-backend.onrender.com
```

## Support

For issues or questions, check:
- Render documentation: https://render.com/docs
- Vercel documentation: https://vercel.com/docs
- MongoDB Atlas documentation: https://docs.atlas.mongodb.com

