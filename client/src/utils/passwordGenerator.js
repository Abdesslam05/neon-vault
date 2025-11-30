const symbols = '!@#$%^&*()_-+=[]{}<>?';

const randomFrom = (chars) => chars[Math.floor(Math.random() * chars.length)];

const generatePassword = ({
  length = 16,
  useSymbols = true,
  useNumbers = true,
  useUpper = true,
  useLower = true,
} = {}) => {
  let charset = '';
  if (useLower) charset += 'abcdefghijklmnopqrstuvwxyz';
  if (useUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (useNumbers) charset += '0123456789';
  if (useSymbols) charset += symbols;

  if (!charset) return '';

  const password = Array.from({ length }, () => randomFrom(charset)).join('');
  return password;
};

export default generatePassword;
