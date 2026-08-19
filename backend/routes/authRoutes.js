import express from 'express';
import { login, getMe } from '../controllers/authController.js';
import { protect, admin } from '../middleware/auth.js';
const router = express.Router();
router.post('/login', login);
router.get('/me', protect, admin, getMe);
export default router;
