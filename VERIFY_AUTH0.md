# Quick Auth0 Verification Checklist

## ✅ Your Current Setup

**Domain:** `dev-lxi2vw3wbdo4kdcp.us.auth0.com`  
**Client ID:** `tW9GUrVwsdinKyQPEHo0z0XcSkyWvvfG`

## 🔧 What You Need to Do in Auth0 Dashboard

### 1. Go to Your Application Settings
- Visit: https://manage.auth0.com
- Navigate to: **Applications** > **Your Application** (with Client ID: `tW9GUrVwsdinKyQPEHo0z0XcSkyWvvfG`)

### 2. Configure These URLs (IMPORTANT!)

In the **Application URIs** section, add these **exact** URLs:

**Allowed Callback URLs:**
```
http://localhost:5173
http://localhost:5173/
```

**Allowed Logout URLs:**
```
http://localhost:5173
http://localhost:5173/
```

**Allowed Web Origins:**
```
http://localhost:5173
```

### 3. Verify Application Type
- Make sure it's set to **"Single Page Application"**
- Token Endpoint Authentication Method should be **"None"**

### 4. Enable Google Login
- Go to **Authentication** > **Social**
- Enable **Google** connection
- Make sure your application is enabled for this connection

### 5. Save Changes
- Click **"Save Changes"** button at the bottom

## 🚀 Test Your Setup

1. **Restart your dev server:**
   ```bash
   npm run dev
   ```

2. **Open browser:**
   - Go to: `http://localhost:5173`
   - Click "Login with Google"
   - Should redirect to Auth0 login page
   - After login, should redirect back to your app

## ⚠️ If You Still See Errors

The error you're seeing is likely because:
1. The callback URLs aren't configured in Auth0 Dashboard
2. The URLs don't match exactly (check for http vs https, port numbers, trailing slashes)

**Solution:** Make sure `http://localhost:5173` is EXACTLY in your Auth0 Allowed Callback URLs list.

## 📝 Quick Copy-Paste for Auth0 Dashboard

Copy this into **Allowed Callback URLs** field:
```
http://localhost:5173,http://localhost:5173/
```

Copy this into **Allowed Logout URLs** field:
```
http://localhost:5173,http://localhost:5173/
```

Copy this into **Allowed Web Origins** field:
```
http://localhost:5173
```

