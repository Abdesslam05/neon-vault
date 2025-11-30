const patterns = ['password', '12345', 'qwerty', 'letmein', 'welcome'];

const passwordStrength = (password = '') => {
  if (typeof password !== 'string') {
    return { score: 0, label: 'weak', suggestions: ['Use more unique characters'] };
  }

  let score = 0;
  const suggestions = [];
  const uniqueChars = new Set(password.split('')).size;

  if (password.length >= 12) score += 35;
  else if (password.length >= 8) score += 20;
  else suggestions.push('Use at least 12 characters');

  if (/[a-z]/.test(password)) score += 10;
  else suggestions.push('Add lowercase letters');

  if (/[A-Z]/.test(password)) score += 10;
  else suggestions.push('Add uppercase letters');

  if (/[0-9]/.test(password)) score += 10;
  else suggestions.push('Add digits');

  if (/[^A-Za-z0-9]/.test(password)) score += 15;
  else suggestions.push('Add special characters');

  if (uniqueChars >= Math.min(10, password.length)) score += 10;
  else suggestions.push('Avoid repeating characters');

  if (patterns.some((p) => password.toLowerCase().includes(p))) {
    score -= 25;
    suggestions.push('Avoid common words or sequences');
  }

  const normalized = Math.max(0, Math.min(100, score));
  let label = 'weak';
  if (normalized >= 80) label = 'very-strong';
  else if (normalized >= 60) label = 'strong';
  else if (normalized >= 40) label = 'fair';

  return { score: normalized, label, suggestions };
};

export default passwordStrength;
