import React from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'
import { Auth0Provider } from '@auth0/auth0-react'

// Get Auth0 configuration from environment variables
const domain = import.meta.env.VITE_AUTH0_DOMAIN
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID

// Check if using placeholder values
const isPlaceholder = domain === 'your-domain.auth0.com' || clientId === 'your-client-id'

const root = createRoot(document.getElementById('root'))

// Validate environment variables
if (!domain || !clientId || isPlaceholder) {
  const errorMessage = `
    Missing or invalid Auth0 configuration!
    
    Please update your .env file in the root directory with your actual Auth0 credentials:
    
    VITE_AUTH0_DOMAIN=your-actual-domain.auth0.com
    VITE_AUTH0_CLIENT_ID=your-actual-client-id
    
    Get these values from: https://manage.auth0.com > Applications > Your App > Settings
    See SETUP.md for detailed instructions.
  `
  console.error(errorMessage)
  
  // Display error in the UI
  root.render(
    <div className="min-vh-100 bg-light d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow">
              <div className="card-body">
                <h4 className="card-title text-danger mb-4">⚠️ Configuration Required</h4>
                <p className="card-text">
                  To run this application, you need to configure Auth0 credentials.
                </p>
                <div className="alert alert-info">
                  <h6 className="alert-heading">Quick Setup:</h6>
                  <ol className="mb-0">
                    <li>Get your Auth0 credentials from <a href="https://manage.auth0.com" target="_blank" rel="noopener noreferrer">Auth0 Dashboard</a></li>
                    <li>Open <code>.env</code> file in the project root</li>
                    <li>Replace the placeholder values with your actual credentials</li>
                    <li>Restart the development server</li>
                  </ol>
                </div>
                <div className="mb-3">
                  <strong>Your .env file should look like:</strong>
                  <pre className="bg-light p-3 rounded mt-2 mb-0">
VITE_AUTH0_DOMAIN=dev-abc123.us.auth0.com{'\n'}
VITE_AUTH0_CLIENT_ID=xyz123ABC456def789GHI
                  </pre>
                </div>
                <div className="d-flex gap-2">
                  <a href="https://manage.auth0.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Go to Auth0 Dashboard
                  </a>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary">
                    View SETUP.md
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} else {
  root.render(
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: window.location.origin,
        connection: 'google-oauth2', // This enables Google login
        // Uncomment and add your API audience if you need access tokens for API calls
        // audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      }}
      // Enable better error handling
      onRedirectCallback={(appState) => {
        window.history.replaceState(
          {},
          document.title,
          appState?.returnTo || window.location.pathname
        );
      }}
    >
      <App />
    </Auth0Provider>
  )
}
