const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
    citizen: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
        type: String,
        enum: ['Waste Management', 'Roads', 'Electricity', 'Water', 'Other'],
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Resolved'],
        default: 'Pending'
    },
    assignedOfficer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    imageUrl: { type: String } // For proof of the issue
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);