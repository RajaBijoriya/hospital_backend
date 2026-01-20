import express from 'express';
import { authenticate, authorizeRole } from '../middleware/auth.js';
import {
    bookAppointment,
    getAppointments,
    getAppointmentById,
    updateAppointment,
    cancelAppointment,
    deleteAppointment,
} from '../controllers/appointmentController.js';

const router = express.Router();

// Book appointment (patient)
router.post('/book', authenticate, authorizeRole('patient'), bookAppointment);

// Get all appointments (with filters)
router.get('/', authenticate, getAppointments);

// Get appointment by ID
router.get('/:appointmentId', authenticate, getAppointmentById);

// Update appointment
router.put('/:appointmentId', authenticate, updateAppointment);

// Cancel appointment
router.put('/:appointmentId/cancel', authenticate, cancelAppointment);

// Delete appointment (admin)
router.delete('/:appointmentId', authenticate, deleteAppointment);

export default router;
