import Appointment from '../models/Appointment.js';

export const bookAppointment = async (req, res) => {
    try {
        const { patientId, doctorId, appointmentDate, appointmentTime, reason } = req.body;

        if (!patientId || !doctorId || !appointmentDate || !appointmentTime || !reason) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        // Validate appointment date is in future
        const appointmentDateTime = new Date(`${appointmentDate}T${appointmentTime}`);
        if (appointmentDateTime <= new Date()) {
            return res.status(400).json({ message: 'Appointment date and time must be in the future' });
        }

        // Check if doctor already has an appointment at this time
        const existingAppointment = await Appointment.findOne({
            doctorId,
            appointmentDate,
            appointmentTime,
            status: { $ne: 'cancelled' },
        });

        if (existingAppointment) {
            return res
                .status(400)
                .json({ message: 'Doctor is not available at this date and time' });
        }

        const appointment = new Appointment({
            patientId,
            doctorId,
            appointmentDate: new Date(appointmentDate),
            appointmentTime,
            reason,
            status: 'pending',
        });

        await appointment.save();
        await appointment.populate(['patientId', 'doctorId']);

        res.status(201).json({
            message: 'Appointment booked successfully',
            data: appointment,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAppointments = async (req, res) => {
    try {
        const { userId, role } = req.query;

        let filter = {};

        if (role === 'patient' && userId) {
            filter.patientId = userId;
        } else if (role === 'doctor' && userId) {
            filter.doctorId = userId;
        }

        const appointments = await Appointment.find(filter)
            .populate('patientId', 'fullName email phone')
            .populate('doctorId', 'fullName specialization email');

        res.status(200).json({
            message: 'Appointments retrieved successfully',
            count: appointments.length,
            data: appointments,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAppointmentById = async (req, res) => {
    try {
        const { appointmentId } = req.params;

        const appointment = await Appointment.findById(appointmentId)
            .populate('patientId')
            .populate('doctorId');

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.status(200).json({
            message: 'Appointment retrieved successfully',
            data: appointment,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateAppointment = async (req, res) => {
    try {
        const { appointmentId } = req.params;
        const { appointmentDate, appointmentTime, reason, status, notes } = req.body;

        const appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        if (appointment.status === 'cancelled') {
            return res.status(400).json({ message: 'Cannot update a cancelled appointment' });
        }

        if (appointmentDate || appointmentTime) {
            const newDateTime = new Date(`${appointmentDate || appointment.appointmentDate}T${appointmentTime || appointment.appointmentTime}`);
            if (newDateTime <= new Date()) {
                return res
                    .status(400)
                    .json({ message: 'Appointment date and time must be in the future' });
            }
        }

        if (appointmentDate) appointment.appointmentDate = new Date(appointmentDate);
        if (appointmentTime) appointment.appointmentTime = appointmentTime;
        if (reason) appointment.reason = reason;
        if (status && ['pending', 'confirmed', 'completed', 'cancelled'].includes(status)) {
            appointment.status = status;
        }
        if (notes) appointment.notes = notes;

        await appointment.save();
        await appointment.populate(['patientId', 'doctorId']);

        res.status(200).json({
            message: 'Appointment updated successfully',
            data: appointment,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const cancelAppointment = async (req, res) => {
    try {
        const { appointmentId } = req.params;
        const { cancelledBy, cancellationReason } = req.body;

        if (!cancelledBy || !['patient', 'doctor'].includes(cancelledBy)) {
            return res.status(400).json({ message: 'Please specify who is cancelling and a reason' });
        }

        const appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        if (appointment.status === 'cancelled') {
            return res.status(400).json({ message: 'Appointment is already cancelled' });
        }

        appointment.status = 'cancelled';
        appointment.cancelledAt = new Date();
        appointment.cancelledBy = cancelledBy;
        appointment.cancellationReason = cancellationReason || '';

        await appointment.save();
        await appointment.populate(['patientId', 'doctorId']);

        res.status(200).json({
            message: 'Appointment cancelled successfully',
            data: appointment,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteAppointment = async (req, res) => {
    try {
        const { appointmentId } = req.params;

        const appointment = await Appointment.findByIdAndDelete(appointmentId);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.status(200).json({
            message: 'Appointment deleted successfully',
            data: appointment,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
