import { useAuth0 } from '@auth0/auth0-react';

const Profile = () => {
  const { user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading || !isAuthenticated || !user) return null;

  return (
    <div className="card shadow-sm">
      <div className="card-body d-flex align-items-center gap-3">
        {user.picture && (
          <img
            src={user.picture}
            alt={user.name || 'User avatar'}
            className="rounded-circle"
            width="60"
            height="60"
          />
        )}
        <div>
          <h5 className="card-title mb-1">{user.name || 'Authenticated User'}</h5>
          {user.email && <p className="card-text text-muted mb-0">{user.email}</p>}
        </div>
      </div>
    </div>
  );
};

export default Profile;

