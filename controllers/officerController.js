const mongoose = require('mongoose');
const Permit = require('../models/Permit');
const Complaint = require('../models/Complaint');

exports.getOfficerTasks = async (req, res) => {
    try {
        const officerId = req.user._id;

        // 2. Explicitly convert the ID to a MongoDB ObjectId
        const objectId = new mongoose.Types.ObjectId(officerId);

        const permits = await Permit.find({ assignedOfficer: objectId })
            .populate('citizen', 'name email');
        
        const complaints = await Complaint.find({ assignedOfficer: objectId })
            .populate('citizen', 'name email');

        res.status(200).json({ success: true, permits, complaints });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};