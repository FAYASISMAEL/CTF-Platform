# Fix Callback URL Mismatch Error

## The Problem
You're seeing: **"Callback URL mismatch. The provided redirect_uri is not in the list of allowed callback URLs."**

This happens because Auth0 doesn't recognize the URL your app is trying to redirect to after login.

## The Solution

### Step 1: Find Your Current URL
Check what URL your app is running on. It's likely one of these:
- `http://localhost:5173` (default Vite port)
- `http://localhost:3000` (if using different port)
- `http://127.0.0.1:5173` (alternative localhost format)

### Step 2: Add URLs to Auth0 Dashboard

1. Go to [Auth0 Dashboard](https://manage.auth0.com)
2. Navigate to **Applications** > **Your Application** > **Settings**
3. Scroll down to **Application URIs** section
4. Add these URLs (one per line):

**Allowed Callback URLs:**
```
http://localhost:5173
http://localhost:5173/
http://127.0.0.1:5173
http://127.0.0.1:5173/
```

**Allowed Logout URLs:**
```
http://localhost:5173
http://localhost:5173/
http://127.0.0.1:5173
http://127.0.0.1:5173/
```

**Allowed Web Origins:**
```
http://localhost:5173
http://127.0.0.1:5173
```

### Step 3: Save Changes
Click **Save Changes** at the bottom of the page.

### Step 4: Restart Your App
Stop and restart your development server:
```bash
# Stop server (Ctrl+C)
npm run dev
```

### Step 5: Try Login Again
The error should be resolved!

## Important Notes

- **No trailing slash vs trailing slash**: Some browsers might send URLs with or without trailing slashes. Adding both versions ensures it works.
- **localhost vs 127.0.0.1**: Some systems use `127.0.0.1` instead of `localhost`. Adding both covers all cases.
- **Port number**: Make sure the port matches what Vite is using (usually 5173).

## If Still Not Working

1. Check the browser console for the exact redirect_uri being sent
2. Make sure that exact URL (including port) is in the Allowed Callback URLs
3. Clear browser cache and cookies
4. Try in an incognito/private window

