import { withAuthenticationRequired } from '@auth0/auth0-react';

const ProtectedRoute = ({ component, ...props }) => {
  const Component = withAuthenticationRequired(component, {
    onRedirecting: () => (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Redirecting to login...</p>
        </div>
      </div>
    ),
  });
  return <Component {...props} />;
};

export default ProtectedRoute;

