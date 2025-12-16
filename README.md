# CTF Platform

A Capture The Flag (CTF) platform built with React, featuring Google Auth0 authentication, challenge solving, and badge rewards.

## Features

- 🔐 **Google Auth0 Login** - Secure authentication using Auth0 with Google OAuth
- 🏴 **5 Built-in Challenges** - Various difficulty levels covering web security and cryptography
- 🎖️ **Badge System** - Earn unique badges for completing challenges
- 📊 **User Dashboard** - Track your progress, points, and earned badges
- 🎨 **Clean UI** - Modern Bootstrap-based design

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Auth0

1. Sign up for a free Auth0 account at [auth0.com](https://auth0.com)
2. Create a new Application (Single Page Application)
3. Enable Google Social Connection in Auth0 Dashboard:
   - Go to Authentication > Social
   - Enable Google connection
4. Create a `.env` file in the root directory with your Auth0 credentials:
   ```env
   VITE_AUTH0_DOMAIN=your-domain.auth0.com
   VITE_AUTH0_CLIENT_ID=your-client-id
   ```
   **Where to find these values:**
   - Go to [Auth0 Dashboard](https://manage.auth0.com)
   - Navigate to **Applications** > **Your Application** > **Settings**
   - Copy the **Domain** and **Client ID** values
   - Replace `your-domain.auth0.com` and `your-client-id` with your actual values
5. Add your application URL to Auth0 Allowed Callback URLs:
   - In Auth0 Dashboard > Applications > Your App > Settings
   - Add `http://localhost:5173` (or your production URL) to:
     - Allowed Callback URLs
     - Allowed Logout URLs
     - Allowed Web Origins

### 3. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Challenges

1. **Welcome Flag** (Easy, 100 points) - Find the flag in the page source
2. **Base64 Decode** (Easy, 150 points) - Decode a base64 string
3. **JavaScript Console** (Medium, 200 points) - Find the flag in browser console
4. **Cookie Monster** (Medium, 250 points) - Find the flag in browser cookies
5. **Caesar Cipher** (Hard, 300 points) - Decrypt a Caesar cipher

## Project Structure

```
sudoctf/
├── src/
│   ├── components/       # React components
│   │   ├── Navbar.jsx
│   │   ├── Home.jsx
│   │   ├── ChallengeList.jsx
│   │   ├── ChallengeDetail.jsx
│   │   └── Dashboard.jsx
│   ├── data/            # Challenge data
│   │   └── challenges.js
│   ├── utils/           # Utility functions
│   │   └── storage.js
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point (includes Auth0Provider)
├── .env                 # Environment variables (create this file)
└── package.json
```

## Technologies Used

- React 19
- React Router DOM
- Auth0 React SDK
- Bootstrap 5
- Vite

## Notes

- User progress and badges are stored in browser localStorage
- Each user's progress is tracked by their Auth0 user ID
- Challenges can be completed multiple times, but badges are only awarded once

## License

MIT
