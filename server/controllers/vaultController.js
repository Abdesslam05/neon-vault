import VaultItem from '../models/VaultItem.js';
import { encryptText, decryptText } from '../config/encryption.js';
import passwordStrength from '../utils/passwordStrength.js';

const cleanTrash = async (user) => {
  const days = user.trashRetentionDays || 30;
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  await VaultItem.deleteMany({
    user: user._id,
    isDeleted: true,
    deletedAt: { $lte: cutoff },
  });
};

export const createVaultItem = async (req, res) => {
  try {
    const { name, url, username, password, category, icon, notes } = req.body;
    if (!name || !password) {
      return res.status(400).json({ message: 'Name and password are required' });
    }

    const encrypted = encryptText(password);
    const strength = passwordStrength(password).score;

    const item = await VaultItem.create({
      user: req.user._id,
      name,
      url,
      username,
      password: encrypted,
      category: category || 'General',
      icon: icon || '🔐',
      notes,
      strength,
    });

    return res.status(201).json(item);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create vault item' });
  }
};

export const getVaultItems = async (req, res) => {
  await cleanTrash(req.user);
  const items = await VaultItem.find({ user: req.user._id, isDeleted: false }).sort({
    updatedAt: -1,
  });
  return res.json(items);
};

export const getTrash = async (req, res) => {
  await cleanTrash(req.user);
  const items = await VaultItem.find({ user: req.user._id, isDeleted: true }).sort({
    deletedAt: -1,
  });
  return res.json(items);
};

export const updateVaultItem = async (req, res) => {
  try {
    const { id } = req.params;
    const update = { ...req.body };
    if (update.password) {
      const plain = update.password;
      update.password = encryptText(plain);
      update.strength = passwordStrength(plain).score;
    }

    const item = await VaultItem.findOneAndUpdate(
      { _id: id, user: req.user._id, isDeleted: false },
      update,
      { new: true },
    );

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    return res.json(item);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update item' });
  }
};

export const softDeleteVaultItem = async (req, res) => {
  const { id } = req.params;
  const item = await VaultItem.findOneAndUpdate(
    { _id: id, user: req.user._id, isDeleted: false },
    { isDeleted: true, deletedAt: new Date() },
    { new: true },
  );

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  return res.json({ message: 'Moved to trash' });
};

export const restoreVaultItem = async (req, res) => {
  const { id } = req.params;
  const item = await VaultItem.findOneAndUpdate(
    { _id: id, user: req.user._id, isDeleted: true },
    { isDeleted: false, deletedAt: null },
    { new: true },
  );

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  return res.json(item);
};

export const hardDeleteVaultItem = async (req, res) => {
  const { id } = req.params;
  const deleted = await VaultItem.findOneAndDelete({ _id: id, user: req.user._id });
  if (!deleted) {
    return res.status(404).json({ message: 'Item not found' });
  }
  return res.json({ message: 'Deleted permanently' });
};

export const revealPassword = async (req, res) => {
  const { id } = req.params;
  const item = await VaultItem.findOne({ _id: id, user: req.user._id, isDeleted: false });
  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  const password = decryptText(item.password);
  item.lastViewedAt = new Date();
  await item.save();
  return res.json({ password });
};
