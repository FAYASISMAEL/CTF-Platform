# Quick Start Guide

## Step 1: Get Your Auth0 Credentials

1. Go to [Auth0 Dashboard](https://manage.auth0.com)
2. If you don't have an account, sign up for free
3. Create a new Application:
   - Click **Applications** > **Create Application**
   - Choose **Single Page Application**
   - Select **React** as the technology
4. Get your credentials:
   - In your application settings, copy:
     - **Domain** (e.g., `dev-abc123.us.auth0.com`)
     - **Client ID** (e.g., `xyz123ABC456def789GHI`)

## Step 2: Update .env File

1. Open `.env` file in the project root (`sudoctf/.env`)
2. Replace the placeholder values:

```env
VITE_AUTH0_DOMAIN=dev-abc123.us.auth0.com
VITE_AUTH0_CLIENT_ID=xyz123ABC456def789GHI
```

**Replace with YOUR actual values from Auth0 Dashboard!**

## Step 3: Configure Auth0 URLs

In Auth0 Dashboard > Your Application > Settings, add:

- **Allowed Callback URLs**: `http://localhost:5173`
- **Allowed Logout URLs**: `http://localhost:5173`
- **Allowed Web Origins**: `http://localhost:5173`

## Step 4: Enable Google Login

1. Go to **Authentication** > **Social**
2. Click **Create Connection** > **Google**
3. Follow the setup wizard
4. Make sure the connection is enabled for your application

## Step 5: Restart Development Server

After updating `.env`:

```bash
# Stop the server (Ctrl+C)
# Then restart:
npm run dev
```

The website should now work! 🎉

## Troubleshooting

- **Still seeing configuration error?** Make sure you saved the `.env` file and restarted the dev server
- **Login not working?** Check that you added the callback URLs in Auth0
- **Google login not showing?** Make sure you enabled the Google social connection

