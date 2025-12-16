/**
 * Auth0 Token Utilities
 * 
 * Example usage in a component:
 * 
 * import { useAuth0 } from '@auth0/auth0-react';
 * 
 * const MyComponent = () => {
 *   const { getAccessTokenSilently } = useAuth0();
 *   
 *   const fetchData = async () => {
 *     try {
 *       const token = await getAccessTokenSilently();
 *       const response = await fetch('/api/data', {
 *         headers: {
 *           Authorization: `Bearer ${token}`
 *         }
 *       });
 *       const data = await response.json();
 *       return data;
 *     } catch (error) {
 *       console.error('Error:', error);
 *     }
 *   };
 *   
 *   return <button onClick={fetchData}>Fetch Data</button>;
 * };
 */

/**
 * Get access token silently
 * @param {Function} getAccessTokenSilently - From useAuth0 hook
 * @returns {Promise<string>} Access token
 */
export const getAccessToken = async (getAccessTokenSilently) => {
  try {
    const token = await getAccessTokenSilently();
    return token;
  } catch (error) {
    console.error('Error getting access token:', error);
    throw error;
  }
};

/**
 * Create Authorization header with Bearer token
 * @param {string} token - Access token
 * @returns {string} Authorization header value
 */
export const createAuthHeader = (token) => {
  return `Bearer ${token}`;
};

/**
 * Get Authorization header with token
 * @param {Function} getAccessTokenSilently - From useAuth0 hook
 * @returns {Promise<string>} Authorization header value
 */
export const getAuthHeader = async (getAccessTokenSilently) => {
  const token = await getAccessTokenSilently();
  return createAuthHeader(token);
};

/**
 * Make authenticated API request
 * @param {Function} getAccessTokenSilently - From useAuth0 hook
 * @param {string} url - API endpoint URL
 * @param {Object} options - Fetch options (method, body, etc.)
 * @returns {Promise<Response>} Fetch response
 */
export const authenticatedFetch = async (getAccessTokenSilently, url, options = {}) => {
  try {
    const token = await getAccessTokenSilently();
    
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response;
  } catch (error) {
    console.error('Error making authenticated request:', error);
    throw error;
  }
};
