import SecureNote from '../models/SecureNote.js';
import { encryptText, decryptText } from '../config/encryption.js';

const cleanTrash = async (user) => {
  const days = user.trashRetentionDays || 30;
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  await SecureNote.deleteMany({
    user: user._id,
    isDeleted: true,
    deletedAt: { $lte: cutoff },
  });
};

export const createNote = async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content required' });
    }

    const encryptedContent = encryptText(content);
    const note = await SecureNote.create({
      user: req.user._id,
      title,
      content: encryptedContent,
      tags,
    });

    return res.status(201).json(note);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create note' });
  }
};

export const getNotes = async (req, res) => {
  await cleanTrash(req.user);
  const notes = await SecureNote.find({ user: req.user._id, isDeleted: false }).sort({
    updatedAt: -1,
  });
  return res.json(notes);
};

export const getTrashNotes = async (req, res) => {
  await cleanTrash(req.user);
  const notes = await SecureNote.find({ user: req.user._id, isDeleted: true }).sort({
    deletedAt: -1,
  });
  return res.json(notes);
};

export const getNoteContent = async (req, res) => {
  const { id } = req.params;
  const note = await SecureNote.findOne({ _id: id, user: req.user._id, isDeleted: false });
  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }

  const content = decryptText(note.content);
  return res.json({ content });
};

export const updateNote = async (req, res) => {
  const { id } = req.params;
  const update = { ...req.body };
  if (update.content) {
    update.content = encryptText(update.content);
  }

  const note = await SecureNote.findOneAndUpdate(
    { _id: id, user: req.user._id, isDeleted: false },
    update,
    { new: true },
  );

  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }
  return res.json(note);
};

export const softDeleteNote = async (req, res) => {
  const { id } = req.params;
  const note = await SecureNote.findOneAndUpdate(
    { _id: id, user: req.user._id, isDeleted: false },
    { isDeleted: true, deletedAt: new Date() },
    { new: true },
  );

  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }
  return res.json({ message: 'Moved to trash' });
};

export const restoreNote = async (req, res) => {
  const { id } = req.params;
  const note = await SecureNote.findOneAndUpdate(
    { _id: id, user: req.user._id, isDeleted: true },
    { isDeleted: false, deletedAt: null },
    { new: true },
  );

  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }
  return res.json(note);
};

export const hardDeleteNote = async (req, res) => {
  const { id } = req.params;
  const deleted = await SecureNote.findOneAndDelete({ _id: id, user: req.user._id });
  if (!deleted) {
    return res.status(404).json({ message: 'Note not found' });
  }
  return res.json({ message: 'Deleted permanently' });
};
