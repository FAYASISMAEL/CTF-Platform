// Challenge data structure
export const challenges = [
  {
    id: 1,
    title: 'Welcome Flag',
    category: 'General',
    difficulty: 'Easy',
    points: 100,
    description: 'Find the flag hidden in the page source. Right-click and view page source!',
    hint: 'Check the HTML comments',
    flag: 'FLAG{W3LC0M3_T0_CTF}',
    badge: {
      name: 'First Steps',
      icon: '🏁',
      description: 'Completed your first challenge!'
    }
  },
  {
    id: 2,
    title: 'Base64 Decode',
    category: 'Cryptography',
    difficulty: 'Easy',
    points: 150,
    description: 'Decode this base64 string to find the flag: RkxBR3tCQVNFNjRfSVMfRkFOU30=',
    hint: 'Use an online base64 decoder or JavaScript atob() function',
    flag: 'FLAG{BASE64_IS_FANS}',
    badge: {
      name: 'Code Breaker',
      icon: '🔐',
      description: 'Solved a cryptography challenge!'
    }
  },
  {
    id: 3,
    title: 'JavaScript Console',
    category: 'Web',
    difficulty: 'Medium',
    points: 200,
    description: 'Open your browser\'s developer console and look for the flag.',
    hint: 'Press F12 and check the Console tab',
    flag: 'FLAG{CONSOLE_LOGGER}',
    badge: {
      name: 'Developer',
      icon: '💻',
      description: 'Mastered the browser console!'
    }
  },
  {
    id: 4,
    title: 'Cookie Monster',
    category: 'Web',
    difficulty: 'Medium',
    points: 250,
    description: 'Find the flag stored in a cookie. Check your browser\'s developer tools!',
    hint: 'Look in Application/Storage tab for Cookies',
    flag: 'FLAG{COOKIE_LOVER}',
    badge: {
      name: 'Cookie Master',
      icon: '🍪',
      description: 'Found the hidden cookie!'
    }
  },
  {
    id: 5,
    title: 'Caesar Cipher',
    category: 'Cryptography',
    difficulty: 'Hard',
    points: 300,
    description: 'Decrypt this Caesar cipher (shift of 3): IODJ{FDHVDU_FKDOOHQJH}',
    hint: 'Each letter is shifted by 3 positions in the alphabet',
    flag: 'FLAG{CAESAR_CHALLENGE}',
    badge: {
      name: 'Cryptographer',
      icon: '🔑',
      description: 'Solved an advanced cipher!'
    }
  }
];

// Helper function to get challenge by ID
export const getChallengeById = (id) => {
  return challenges.find(challenge => challenge.id === parseInt(id));
};

