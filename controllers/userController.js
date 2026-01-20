import User from '../models/User.js';

export const getAllPatients = async (req, res) => {
    try {
        const patients = await User.find({ role: 'patient' }).select('-password');
        res.status(200).json({
            message: 'Patients retrieved successfully',
            count: patients.length,
            data: patients,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllDoctors = async (req, res) => {
    try {
        const doctors = await User.find({ role: 'doctor' }).select('-password');
        res.status(200).json({
            message: 'Doctors retrieved successfully',
            count: doctors.length,
            data: doctors,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getUserById = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await User.findById(userId).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            message: 'User retrieved successfully',
            data: user,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateUserProfile = async (req, res) => {
    try {
        const { userId } = req.params;
        const { fullName, phone, bio, specialization } = req.body;

        const user = await User.findByIdAndUpdate(
            userId,
            {
                ...(fullName && { fullName }),
                ...(phone && { phone }),
                ...(bio && { bio }),
                ...(specialization && { specialization }),
            },
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            message: 'User updated successfully',
            data: user,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
