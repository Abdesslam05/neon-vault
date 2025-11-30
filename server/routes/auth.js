import express from 'express';
import authMiddleware from '../middleware/auth.js';
import autoLock from '../middleware/autoLock.js';
import { login, register, me, enable2fa, verify2fa, strength } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/strength', strength);
router.get('/me', authMiddleware, autoLock, me);
router.post('/enable-2fa', authMiddleware, autoLock, enable2fa);
router.post('/verify-2fa', authMiddleware, autoLock, verify2fa);

export default router;
