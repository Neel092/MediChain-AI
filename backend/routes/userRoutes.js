import express from 'express';
import { getUserProfile, updateProfile } from '../controllers/userController.js';

const router = express.Router();

router.get('/profile/:id', getUserProfile);
router.patch('/profile/:id', updateProfile);

export default router;
