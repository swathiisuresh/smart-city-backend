const mongoose = require('mongoose');

const permitSchema = new mongoose.Schema({
    citizen: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    // Updated to match your UI options or your specific categories
    type: { type: String, enum: ['Construction', 'Event', 'Roadwork', 'Residential'], required: true },

    // NEW: Fields to match your frontend UI
    propertyId: { type: String, required: true },
    blueprint: { type: String }, // Stores the filename from Multer

    status: {
        type: String,
        enum: ['Pending', 'Assigned', 'Approved', 'Rejected'],
        default: 'Pending'
    },
    assignedOfficer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    adminRemarks: { type: String },
    officerRemarks: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Permit', permitSchema);