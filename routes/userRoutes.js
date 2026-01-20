import express from 'express';
import { authenticate, authorizeRole } from '../middleware/auth.js';
import {
    getAllPatients,
    getAllDoctors,
    getUserById,
    updateUserProfile,
} from '../controllers/userController.js';

const router = express.Router();

// Get all patients
router.get('/patients', getAllPatients);

// Get all doctors
router.get('/doctors', getAllDoctors);

// Get user by ID
router.get('/:userId', authenticate, getUserById);

// Update user profile
router.put('/:userId', authenticate, updateUserProfile);

export default router;
