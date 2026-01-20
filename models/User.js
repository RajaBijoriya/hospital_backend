import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, 'Please provide a username'],
            unique: true,
            minlength: 3,
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Please provide an email'],
            unique: true,
            match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
        },
        password: {
            type: String,
            required: [true, 'Please provide a password'],
            minlength: 6,
            select: false,
        },
        role: {
            type: String,
            enum: ['patient', 'doctor'],
            required: [true, 'Please specify user role'],
        },
        fullName: {
            type: String,
            required: [true, 'Please provide full name'],
        },
        phone: {
            type: String,
            required: [true, 'Please provide phone number'],
        },
        specialization: {
            type: String,
            default: null,
        },
        bio: {
            type: String,
            default: '',
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model('User', userSchema);
