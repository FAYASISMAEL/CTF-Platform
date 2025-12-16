# Quick Setup Guide

## Environment Variables Configuration

Create a `.env` file in the root directory (`sudoctf/.env`) with the following:

```env
VITE_AUTH0_DOMAIN=your-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
```

### Step-by-Step:

1. **Get your Auth0 Domain:**
   - Go to [Auth0 Dashboard](https://manage.auth0.com)
   - Navigate to **Applications** > **Your Application** > **Settings**
   - Copy the **Domain** value (e.g., `dev-abc123.us.auth0.com`)

2. **Get your Auth0 Client ID:**
   - In the same Settings page
   - Copy the **Client ID** value

3. **Create `.env` file:**
   ```bash
   # In the sudoctf directory
   cp env.template .env
   ```

4. **Edit `.env` file:**
   - Replace `your-domain.auth0.com` with your actual domain
   - Replace `your-client-id` with your actual client ID

5. **Configure Auth0 URLs:**
   - In Auth0 Dashboard > Applications > Your App > Settings
   - Add to **Allowed Callback URLs**: `http://localhost:5173`
   - Add to **Allowed Logout URLs**: `http://localhost:5173`
   - Add to **Allowed Web Origins**: `http://localhost:5173`

6. **Enable Google Login:**
   - Go to **Authentication** > **Social**
   - Click **Create Connection** > **Google**
   - Follow the setup wizard
   - Enable the connection for your application

## Example `.env` file:

```env
VITE_AUTH0_DOMAIN=dev-abc123.us.auth0.com
VITE_AUTH0_CLIENT_ID=xyz123ABC456def789GHI
```

## Verify Configuration:

After setting up, run:
```bash
npm run dev
```

The app should start without errors. If you see Auth0-related errors, double-check your `.env` file values.

