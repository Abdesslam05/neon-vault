import express from 'express';
import authMiddleware from '../middleware/auth.js';
import autoLock from '../middleware/autoLock.js';
import {
  createVaultItem,
  getVaultItems,
  updateVaultItem,
  softDeleteVaultItem,
  restoreVaultItem,
  hardDeleteVaultItem,
  revealPassword,
  getTrash,
} from '../controllers/vaultController.js';

const router = express.Router();

router.use(authMiddleware, autoLock);

router.get('/', getVaultItems);
router.get('/trash', getTrash);
router.post('/', createVaultItem);
router.get('/:id/password', revealPassword);
router.put('/:id', updateVaultItem);
router.delete('/:id', softDeleteVaultItem);
router.post('/:id/restore', restoreVaultItem);
router.delete('/:id/hard', hardDeleteVaultItem);

export default router;
