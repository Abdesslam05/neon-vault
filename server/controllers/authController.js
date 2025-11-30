import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { authenticator } from 'otplib';
import User from '../models/User.js';
import passwordStrength from '../utils/passwordStrength.js';

const sanitizeUser = (user) => ({
  id: user._id,
  email: user.email,
  name: user.name,
  twoFactorEnabled: user.twoFactorEnabled,
  autoLockMinutes: user.autoLockMinutes,
  trashRetentionDays: user.trashRetentionDays,
  categories: user.categories,
  createdAt: user.createdAt,
});

const createToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1d' });

export const register = async (req, res) => {
  try {
    const { email, name, masterPassword } = req.body;
    if (!email || !name || !masterPassword) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const hash = await bcrypt.hash(masterPassword, 12);
    const user = await User.create({
      email,
      name,
      masterPasswordHash: hash,
      categories: ['General', 'Work', 'Finance'],
    });

    const token = createToken(user._id);
    return res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ message: 'Registration failed' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, masterPassword, totp } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(masterPassword, user.masterPasswordHash);
    if (!valid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    if (user.twoFactorEnabled) {
      if (!totp) {
        return res.status(206).json({ require2FA: true });
      }

      const verified = authenticator.verify({ token: totp, secret: user.twoFactorSecret });
      if (!verified) {
        return res.status(400).json({ message: 'Invalid 2FA token' });
      }
    }

    user.lastActive = new Date();
    await user.save();

    const token = createToken(user._id);
    return res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ message: 'Login failed' });
  }
};

export const me = async (req, res) => {
  return res.json({ user: sanitizeUser(req.user) });
};

export const enable2fa = async (req, res) => {
  const secret = authenticator.generateSecret();
  const otpauthUrl = authenticator.keyuri(req.user.email, 'NeonVault', secret);
  req.user.twoFactorSecret = secret;
  req.user.twoFactorEnabled = false;
  await req.user.save();
  return res.json({ secret, otpauthUrl });
};

export const verify2fa = async (req, res) => {
  const { token } = req.body;
  if (!token) {
    return res.status(400).json({ message: 'Token required' });
  }

  const verified = authenticator.verify({ token, secret: req.user.twoFactorSecret });
  if (!verified) {
    return res.status(400).json({ message: 'Invalid token' });
  }

  req.user.twoFactorEnabled = true;
  await req.user.save();
  return res.json({ message: '2FA enabled' });
};

export const strength = (req, res) => {
  const { password } = req.body;
  return res.json(passwordStrength(password));
};
