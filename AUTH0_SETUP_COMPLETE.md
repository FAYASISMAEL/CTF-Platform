# Complete Auth0 Setup Guide for CTF Platform

## Current Configuration Status

✅ **Environment Variables Configured:**
- Domain: `dev-lxi2vw3wbdo4kdcp.us.auth0.com`
- Client ID: `tW9GUrVwsdinKyQPEHo0z0XcSkyWvvfG`

## Step-by-Step Auth0 Dashboard Configuration

### Step 1: Open Auth0 Dashboard
1. Go to [https://manage.auth0.com](https://manage.auth0.com)
2. Log in to your Auth0 account
3. Navigate to **Applications** in the left sidebar
4. Click on your application (the one with Client ID: `tW9GUrVwsdinKyQPEHo0z0XcSkyWvvfG`)

### Step 2: Configure Application URLs

Scroll down to the **Application URIs** section and configure:

#### **Allowed Callback URLs**
Add these URLs (one per line):
```
http://localhost:5173
http://localhost:5173/
http://127.0.0.1:5173
http://127.0.0.1:5173/
```

#### **Allowed Logout URLs**
Add these URLs (one per line):
```
http://localhost:5173
http://localhost:5173/
http://127.0.0.1:5173
http://127.0.0.1:5173/
```

#### **Allowed Web Origins**
Add these URLs (one per line):
```
http://localhost:5173
http://127.0.0.1:5173
```

### Step 3: Application Type Settings

Make sure your application is set as:
- **Application Type**: Single Page Application
- **Token Endpoint Authentication Method**: None (for SPA)

### Step 4: Enable Google Social Login

1. Go to **Authentication** > **Social** in the left sidebar
2. Click on **Google** (or create it if it doesn't exist)
3. Configure Google OAuth:
   - You'll need Google OAuth credentials from [Google Cloud Console](https://console.cloud.google.com)
   - Or use Auth0's built-in Google connection
4. Make sure the Google connection is **enabled** for your application
5. In the **Applications** tab of the Google connection, ensure your application is checked

### Step 5: Save All Changes

Click **Save Changes** at the bottom of the Settings page.

## Step 6: Test Your Setup

1. **Restart your development server:**
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```

2. **Open your browser:**
   - Navigate to `http://localhost:5173`
   - Click "Login with Google" or "Log In"
   - You should be redirected to Auth0 login page
   - After logging in, you should be redirected back to your app

## Troubleshooting

### If you still see "Callback URL mismatch":

1. **Check the exact URL in your browser:**
   - Look at the address bar - what port is it using?
   - Make sure that exact URL (with port) is in Auth0's Allowed Callback URLs

2. **Check browser console:**
   - Open Developer Tools (F12)
   - Look for any errors in the Console tab
   - Check the Network tab for failed requests

3. **Verify .env file:**
   ```bash
   # Make sure these values are correct:
   VITE_AUTH0_DOMAIN=dev-lxi2vw3wbdo4kdcp.us.auth0.com
   VITE_AUTH0_CLIENT_ID=tW9GUrVwsdinKyQPEHo0z0XcSkyWvvfG
   ```

4. **Clear browser cache:**
   - Clear cookies and cache
   - Try in an incognito/private window

### Common Issues:

- **Port mismatch**: If Vite is running on a different port (check terminal output), add that port to Auth0 URLs
- **HTTPS vs HTTP**: Make sure you're using `http://` not `https://` for localhost
- **Trailing slash**: Some browsers add trailing slashes - that's why we include both versions

## Verification Checklist

- [ ] Auth0 credentials are in `.env` file
- [ ] Allowed Callback URLs includes `http://localhost:5173`
- [ ] Allowed Logout URLs includes `http://localhost:5173`
- [ ] Allowed Web Origins includes `http://localhost:5173`
- [ ] Application type is set to "Single Page Application"
- [ ] Google social connection is enabled
- [ ] Development server is running on port 5173
- [ ] Browser is accessing `http://localhost:5173`

## Need Help?

If you're still having issues:
1. Check the browser console for specific error messages
2. Verify all URLs match exactly (including http/https, port numbers, trailing slashes)
3. Make sure you saved changes in Auth0 Dashboard
4. Restart the dev server after making changes

