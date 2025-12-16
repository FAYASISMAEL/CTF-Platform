import { useAuth0 } from '@auth0/auth0-react';

const LoginButton = () => {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();

  if (isLoading || isAuthenticated) return null;

  return (
    <button
      className="btn btn-primary"
      onClick={() => loginWithRedirect()}
    >
      Login with Google
    </button>
  );
};

export default LoginButton;

