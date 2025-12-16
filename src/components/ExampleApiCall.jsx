import { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { authenticatedFetch, getAuthHeader, createAuthHeader, getAccessToken } from '../utils/auth';

/**
 * Example component showing how to use Auth0 access tokens
 * for making authenticated API calls
 */
const ExampleApiCall = () => {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    if (!isAuthenticated) {
      setError('Please login to make API calls');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Method 1: Using the authenticatedFetch utility (easiest)
      const response = await authenticatedFetch(
        getAccessTokenSilently,
        '/api/your-endpoint',
        {
          method: 'GET',
        }
      );
      const result = await response.json();
      setData(result);

      // Method 2: Using getAuthHeader helper
      // const authHeader = await getAuthHeader(getAccessTokenSilently);
      // const response = await fetch('/api/your-endpoint', {
      //   headers: {
      //     Authorization: authHeader,
      //     'Content-Type': 'application/json',
      //   },
      // });
      // const result = await response.json();
      // setData(result);

      // Method 3: Manual token retrieval with createAuthHeader
      // const token = await getAccessToken(getAccessTokenSilently);
      // const response = await fetch('/api/your-endpoint', {
      //   headers: {
      //     Authorization: createAuthHeader(token),
      //     'Content-Type': 'application/json',
      //   },
      // });
      // const result = await response.json();
      // setData(result);

      // Method 4: Direct token usage (most common)
      // const token = await getAccessTokenSilently();
      // const response = await fetch('/api/your-endpoint', {
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //     'Content-Type': 'application/json',
      //   },
      // });
      // const result = await response.json();
      // setData(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="alert alert-info">
        Please login to use this feature
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">Example API Call</h5>
        <button
          className="btn btn-primary"
          onClick={fetchData}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Fetch Data'}
        </button>

        {error && (
          <div className="alert alert-danger mt-3">
            {error}
          </div>
        )}

        {data && (
          <div className="mt-3">
            <pre className="bg-light p-3 rounded">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExampleApiCall;

