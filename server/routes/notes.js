import express from 'express';
import authMiddleware from '../middleware/auth.js';
import autoLock from '../middleware/autoLock.js';
import {
  createNote,
  getNotes,
  updateNote,
  softDeleteNote,
  restoreNote,
  hardDeleteNote,
  getNoteContent,
  getTrashNotes,
} from '../controllers/notesController.js';

const router = express.Router();

router.use(authMiddleware, autoLock);

router.get('/', getNotes);
router.get('/trash', getTrashNotes);
router.post('/', createNote);
router.get('/:id/content', getNoteContent);
router.put('/:id', updateNote);
router.delete('/:id', softDeleteNote);
router.post('/:id/restore', restoreNote);
router.delete('/:id/hard', hardDeleteNote);

export default router;
