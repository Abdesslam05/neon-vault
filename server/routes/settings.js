import express from 'express';
import authMiddleware from '../middleware/auth.js';
import autoLock from '../middleware/autoLock.js';
import {
  getSettings,
  updateSettings,
  changeMasterPassword,
  strength,
} from '../controllers/settingsController.js';

const router = express.Router();

router.use(authMiddleware, autoLock);

router.get('/', getSettings);
router.put('/', updateSettings);
router.post('/master-password', changeMasterPassword);
router.post('/strength', strength);

export default router;
