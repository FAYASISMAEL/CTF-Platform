import { Link } from 'react-router-dom';
import { challenges } from '../data/challenges';
import { useAuth0 } from '@auth0/auth0-react';
import { isChallengeCompleted } from '../utils/storage';

const ChallengeList = () => {
  const { isAuthenticated, user } = useAuth0();
  const userId = user?.sub;

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'success';
      case 'Medium':
        return 'warning';
      case 'Hard':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4">Challenges</h1>
          <div className="row">
            {challenges.map((challenge) => {
              const completed = isAuthenticated && userId
                ? isChallengeCompleted(userId, challenge.id)
                : false;

              return (
                <div key={challenge.id} className="col-md-6 col-lg-4 mb-4">
                  <div className={`card h-100 ${completed ? 'border-success' : ''}`}>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title">{challenge.title}</h5>
                        {completed && (
                          <span className="badge bg-success">✓ Completed</span>
                        )}
                      </div>
                      <p className="text-muted small mb-2">
                        {challenge.category} • {challenge.points} points
                      </p>
                      <span className={`badge bg-${getDifficultyColor(challenge.difficulty)} mb-3`}>
                        {challenge.difficulty}
                      </span>
                      <p className="card-text">{challenge.description}</p>
                      <Link
                        to={`/challenges/${challenge.id}`}
                        className="btn btn-primary btn-sm"
                      >
                        View Challenge
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeList;

