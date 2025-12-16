import { useAuth0 } from '@auth0/auth0-react';
import { getUserProgress } from '../utils/storage';
import { challenges } from '../data/challenges';
import { useEffect, useState } from 'react';

const Dashboard = () => {
  const { isAuthenticated, user } = useAuth0();
  const userId = user?.sub;
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    if (isAuthenticated && userId) {
      setProgress(getUserProgress(userId));
    }
  }, [isAuthenticated, userId]);

  if (!isAuthenticated) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning">
          Please login to view your dashboard.
        </div>
      </div>
    );
  }

  if (!progress) {
    return (
      <div className="container mt-5">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  const completedCount = progress.completedChallenges.length;
  const totalChallenges = challenges.length;
  const completionPercentage = Math.round((completedCount / totalChallenges) * 100);

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4">Dashboard</h1>
          
          <div className="row mb-5">
            <div className="col-md-4 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <h3 className="display-4">{completedCount}</h3>
                  <p className="text-muted mb-0">Challenges Completed</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <h3 className="display-4">{progress.totalPoints}</h3>
                  <p className="text-muted mb-0">Total Points</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <h3 className="display-4">{progress.badges.length}</h3>
                  <p className="text-muted mb-0">Badges Earned</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-body">
              <h3 className="card-title mb-3">Progress</h3>
              <div className="progress mb-2" style={{ height: '30px' }}>
                <div
                  className="progress-bar progress-bar-striped progress-bar-animated"
                  role="progressbar"
                  style={{ width: `${completionPercentage}%` }}
                >
                  {completionPercentage}%
                </div>
              </div>
              <p className="text-muted mb-0">
                {completedCount} of {totalChallenges} challenges completed
              </p>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h3 className="card-title mb-4">Your Badges</h3>
              {progress.badges.length === 0 ? (
                <p className="text-muted">No badges earned yet. Complete challenges to earn badges!</p>
              ) : (
                <div className="row">
                  {progress.badges.map((badge, index) => (
                    <div key={index} className="col-md-6 col-lg-4 mb-3">
                      <div className="card border-success">
                        <div className="card-body text-center">
                          <div className="display-4 mb-2">{badge.icon}</div>
                          <h5 className="card-title">{badge.name}</h5>
                          <p className="card-text small text-muted">
                            {badge.description}
                          </p>
                          {badge.challengeTitle && (
                            <p className="card-text small">
                              <strong>Challenge:</strong> {badge.challengeTitle}
                            </p>
                          )}
                          {badge.points && (
                            <span className="badge bg-primary">
                              {badge.points} points
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

