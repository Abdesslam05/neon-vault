import crypto from 'crypto';

const resolveKey = () => {
  const raw = process.env.ENCRYPTION_KEY;
  if (!raw) {
    throw new Error('ENCRYPTION_KEY is required for encryption');
  }

  if (/^[0-9a-fA-F]{64}$/.test(raw)) {
    return Buffer.from(raw, 'hex');
  }

  if (raw.length === 44 && raw.endsWith('=')) {
    return Buffer.from(raw, 'base64');
  }

  const utf = Buffer.from(raw, 'utf-8');
  if (utf.length < 32) {
    throw new Error('ENCRYPTION_KEY must be at least 32 bytes');
  }

  return utf.slice(0, 32);
};

export const generateIV = () => crypto.randomBytes(12); // GCM recommended size

export const encryptText = (plainText, iv = generateIV()) => {
  const key = resolveKey();
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return {
    cipherText: encrypted.toString('base64'),
    iv: iv.toString('base64'),
    authTag: authTag.toString('base64'),
  };
};

export const decryptText = ({ cipherText, iv, authTag }) => {
  const key = resolveKey();
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(iv, 'base64'));
  decipher.setAuthTag(Buffer.from(authTag, 'base64'));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(cipherText, 'base64')),
    decipher.final(),
  ]);
  return decrypted.toString('utf8');
};
