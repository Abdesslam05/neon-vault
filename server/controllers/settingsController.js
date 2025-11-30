import bcrypt from 'bcryptjs';
import passwordStrength from '../utils/passwordStrength.js';

export const getSettings = (req, res) => {
  const { autoLockMinutes, trashRetentionDays, categories, twoFactorEnabled } = req.user;
  return res.json({ autoLockMinutes, trashRetentionDays, categories, twoFactorEnabled });
};

export const updateSettings = async (req, res) => {
  const { autoLockMinutes, trashRetentionDays, categories } = req.body;
  if (autoLockMinutes !== undefined) req.user.autoLockMinutes = Number(autoLockMinutes);
  if (trashRetentionDays !== undefined) req.user.trashRetentionDays = Number(trashRetentionDays);
  if (Array.isArray(categories)) req.user.categories = categories;
  await req.user.save();
  return res.json({
    autoLockMinutes: req.user.autoLockMinutes,
    trashRetentionDays: req.user.trashRetentionDays,
    categories: req.user.categories,
  });
};

export const changeMasterPassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: 'Missing passwords' });
  }

  const valid = await bcrypt.compare(currentPassword, req.user.masterPasswordHash);
  if (!valid) {
    return res.status(400).json({ message: 'Current password invalid' });
  }

  const hash = await bcrypt.hash(newPassword, 12);
  req.user.masterPasswordHash = hash;
  await req.user.save();
  return res.json({ message: 'Master password updated' });
};

export const strength = (req, res) => {
  const { password } = req.body;
  return res.json(passwordStrength(password));
};
