import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { getChallengeById } from '../data/challenges';
import {
  isChallengeCompleted,
  completeChallenge,
  getUserProgress
} from '../utils/storage';

const ChallengeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth0();
  const challenge = getChallengeById(id);
  const userId = user?.sub;

  const [flagInput, setFlagInput] = useState('');
  const [message, setMessage] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!challenge) {
      navigate('/challenges');
      return;
    }

    if (isAuthenticated && userId) {
      setCompleted(isChallengeCompleted(userId, challenge.id));
    }
  }, [challenge, isAuthenticated, userId, navigate]);

  useEffect(() => {
    // Special handling for JavaScript Console challenge
    if (challenge?.id === 3) {
      console.log('FLAG{CONSOLE_LOGGER}');
    }
  }, [challenge]);

  useEffect(() => {
    // Set cookie for Cookie Monster challenge
    if (challenge?.id === 4) {
      document.cookie = 'flag=FLAG{COOKIE_LOVER}; path=/';
    }
  }, [challenge]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      setMessage('Please login to submit flags');
      return;
    }

    if (flagInput.trim().toUpperCase() === challenge.flag.toUpperCase()) {
      const badgeData = {
        ...challenge.badge,
        challengeId: challenge.id,
        challengeTitle: challenge.title,
        points: challenge.points,
        completedAt: new Date().toISOString()
      };
      
      const progress = completeChallenge(userId, challenge.id, badgeData, challenge.points);
      
      setCompleted(true);
      setMessage('Correct! Challenge completed! 🎉');
      setFlagInput('');
    } else {
      setMessage('Incorrect flag. Try again!');
    }
  };

  if (!challenge) {
    return null;
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h2 className="card-title">{challenge.title}</h2>
                  <p className="text-muted">
                    {challenge.category} • {challenge.points} points
                  </p>
                </div>
                {completed && (
                  <span className="badge bg-success fs-6">Completed ✓</span>
                )}
              </div>

              <div className="mb-4">
                <p className="lead">{challenge.description}</p>
              </div>

              {completed && (
                <div className="alert alert-success mb-4">
                  <h5>🎖️ Badge Earned: {challenge.badge.name} {challenge.badge.icon}</h5>
                  <p className="mb-0">{challenge.badge.description}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mb-4">
                <div className="mb-3">
                  <label htmlFor="flag" className="form-label">
                    Enter Flag:
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="flag"
                    value={flagInput}
                    onChange={(e) => setFlagInput(e.target.value)}
                    placeholder="FLAG{...}"
                    disabled={completed}
                  />
                </div>
                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={completed || !isAuthenticated}
                  >
                    Submit Flag
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowHint(!showHint)}
                  >
                    {showHint ? 'Hide' : 'Show'} Hint
                  </button>
                </div>
              </form>

              {showHint && (
                <div className="alert alert-info">
                  <strong>Hint:</strong> {challenge.hint}
                </div>
              )}

              {message && (
                <div
                  className={`alert ${
                    message.includes('Correct') ? 'alert-success' : 'alert-danger'
                  }`}
                >
                  {message}
                </div>
              )}

              {!isAuthenticated && (
                <div className="alert alert-warning">
                  Please login to submit flags and earn badges!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeDetail;

