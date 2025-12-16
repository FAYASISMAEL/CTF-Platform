import { Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';

const Home = () => {
  const { isAuthenticated, loginWithRedirect } = useAuth0();

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="text-center mb-5">
            <h1 className="display-3 fw-bold mb-4">Welcome to FayasCTF Platform</h1>
            <p className="lead mb-4">
              Test your cybersecurity skills with our collection of capture-the-flag challenges.
              Learn, practice, and compete!
            </p>
            {!isAuthenticated && (
              <button
                className="btn btn-primary btn-lg me-3"
                onClick={() => loginWithRedirect()}
              >
                Get Started
              </button>
            )}
            <Link to="/challenges" className="btn btn-outline-primary btn-lg">
              View Challenges
            </Link>
          </div>

          <div className="row mt-5">
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="display-4 mb-3">📚</div>
                  <h3 className="card-title">Learn</h3>
                  <p className="card-text">
                    Gain knowledge about cybersecurity principles through hands-on challenges.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="display-4 mb-3">🏆</div>
                  <h3 className="card-title">Compete</h3>
                  <p className="card-text">
                    Solve challenges, earn badges, and track your progress on the leaderboard.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="display-4 mb-3">🎖️</div>
                  <h3 className="card-title">Earn Badges</h3>
                  <p className="card-text">
                    Collect unique badges for each challenge you complete and showcase your achievements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

