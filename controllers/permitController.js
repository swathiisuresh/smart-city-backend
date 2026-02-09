const Permit = require('../models/Permit');

// 1. Citizen applies for Permit
// 1. Citizen applies for Permit (UPDATED for File Handling)
exports.applyForPermit = async (req, res) => {
    try {
        console.log("1. User from middleware:", req.user); // Should show user object
        console.log("2. File from multer:", req.file);     // Should show file details
        console.log("3. Body data:", req.body);           // Should show title, propertyId, etc.

        if (!req.file) {
            return res.status(400).json({ message: "File upload failed" });
        }

        const { title, description, type, propertyId } = req.body;

        const permit = await Permit.create({
            title: title || "New Permit",
            description: description || "No description",
            type: type || "Residential",
            propertyId,
            blueprint: req.file.filename,
            citizen: req.user.id // If this is req.user._id in your middleware, change it here!
        });

        res.status(201).json({ success: true, data: permit });
    } catch (error) {
        console.error("ERROR IN CONTROLLER:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.getAllPermits = async (req, res) => {
    try {
        const permits = await Permit.find()
            .populate('citizen', 'name email')
            .populate({
                path: 'assignedOfficer',
                populate: { path: 'department', select: 'name' }
            })
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: permits });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.assignPermitOfficer = async (req, res) => {
    const { permitId } = req.params;
    const { officerId } = req.body;

    try {
        const updatedPermit = await Permit.findByIdAndUpdate(
            permitId,
            { 
                assignedOfficer: officerId, 
                status: 'Assigned'
            },
            { new: true }
        );
        res.status(200).json(updatedPermit);
    } catch (error) {
        res.status(500).json({ message: "Assignment failed" });
    }
};

// controllers/permitController.js

exports.reviewPermit = async (req, res) => {
    const { id } = req.params; // The Permit ID
    const { status, remarks } = req.body; // Sent from Frontend

    try {
        const updatedPermit = await Permit.findByIdAndUpdate(
            id,
            { 
                status: status, 
                officerRemarks: remarks, // Ensure this matches your Schema key
                updatedAt: Date.now()
            },
            { new: true }
        );

        if (!updatedPermit) {
            return res.status(404).json({ message: "Permit not found" });
        }

        res.status(200).json({ success: true, data: updatedPermit });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

exports.getMyPermits = async (req, res) => {
    try {
        // req.user.id comes from the 'protect' middleware
        const permits = await Permit.find({ citizen: req.user.id });
        res.status(200).json({ success: true, count: permits.length, data: permits });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getPermitStats = async (req, res) => {
    try {
        const stats = await Permit.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        // Format the output into a nice object
        const formattedStats = stats.reduce((acc, curr) => {
            acc[curr._id] = curr.count;
            return acc;
        }, {});

        res.status(200).json({ success: true, data: formattedStats });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deletePermit = async (req, res) => {
    const { id } = req.params;
    try {
        const removePermit = await permits.findByIdAndDelete({ _id: id });
        res.status(200).json(removePermit);
    } catch (err) {
        res.status(401).json(err);
    }
};

exports.updatePermitStatus = async (req, res) => {
    const { id } = req.params;
    const { status, remarks } = req.body; // Ensure 'remarks' matches your frontend key

    try {
        const updatedPermit = await Permit.findByIdAndUpdate(
            id,
            { 
                status: status, 
                officerRemarks: remarks // Mapping frontend 'remarks' to backend 'officerRemarks'
            },
            { new: true }
        );
        
        if (!updatedPermit) return res.status(404).json({ message: "Permit not found" });
        
        res.status(200).json(updatedPermit);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getSinglePermit = async (req, res) => {
    try {
        const permit = await Permit.findById(req.params.id).populate('citizen', 'name email');
        res.status(200).json({ success: true, data: permit });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};