// Local storage utilities for user progress and badges
const STORAGE_KEY = 'ctf_user_progress';

export const getUserProgress = (userId) => {
  const data = localStorage.getItem(`${STORAGE_KEY}_${userId}`);
  return data ? JSON.parse(data) : {
    completedChallenges: [],
    badges: [],
    totalPoints: 0
  };
};

export const saveUserProgress = (userId, progress) => {
  localStorage.setItem(`${STORAGE_KEY}_${userId}`, JSON.stringify(progress));
};

export const completeChallenge = (userId, challengeId, badge, points) => {
  const progress = getUserProgress(userId);
  
  if (!progress.completedChallenges.includes(challengeId)) {
    progress.completedChallenges.push(challengeId);
    progress.badges.push(badge);
    progress.totalPoints += points || 0;
    saveUserProgress(userId, progress);
  }
  
  return progress;
};

export const isChallengeCompleted = (userId, challengeId) => {
  const progress = getUserProgress(userId);
  return progress.completedChallenges.includes(challengeId);
};

