import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
    {
        patientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Patient ID is required'],
        },
        doctorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Doctor ID is required'],
        },
        appointmentDate: {
            type: Date,
            required: [true, 'Appointment date is required'],
        },
        appointmentTime: {
            type: String,
            required: [true, 'Appointment time is required'],
        },
        reason: {
            type: String,
            required: [true, 'Reason for appointment is required'],
            minlength: 10,
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'completed', 'cancelled'],
            default: 'pending',
        },
        notes: {
            type: String,
            default: '',
        },
        cancelledAt: {
            type: Date,
            default: null,
        },
        cancelledBy: {
            type: String,
            enum: {
                values: ['patient', 'doctor', null],
                message: 'cancelledBy must be either patient or doctor',
            },
            default: null,
        },
        cancellationReason: {
            type: String,
            default: '',
        },
    },
    { timestamps: true }
);

export default mongoose.model('Appointment', appointmentSchema);
