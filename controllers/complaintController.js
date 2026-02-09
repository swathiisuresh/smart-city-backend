const Complaint = require('../models/Complaint');

// 1. Create a new complaint (UPDATED for File Handling)
exports.createComplaint = async (req, res) => {
    try {
        const { title, description, category } = req.body;
        
        // Use req.user._id or req.user.id depending on your auth middleware
        const citizenId = req.user._id || req.user.id;

        const complaint = await Complaint.create({
            citizen: citizenId,
            title,
            description,
            category,
            // Check if a file was uploaded, otherwise set to null or default
            imageUrl: req.file ? req.file.filename : null 
        });

        res.status(201).json({ success: true, data: complaint });
    } catch (error) {
        console.error("Complaint Creation Error:", error);
        res.status(400).json({ success: false, message: error.message });
    }
};

// 2. Get citizen's own complaints (UPDATED for consistency)
exports.getMyComplaints = async (req, res) => {
    try {
        const citizenId = req.user._id || req.user.id;
        const complaints = await Complaint.find({ citizen: citizenId }).sort({ createdAt: -1 });
        
        res.status(200).json({ success: true, data: complaints });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. Admin/Officer: Get all complaints
exports.getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find()
            // Change 'userDetails' to 'citizen' to match your model
            .populate('citizen', 'name email') 
            .populate({
                path: 'assignedOfficer',
                populate: { path: 'department', select: 'name' }
            })
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: complaints });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Update complaint status
exports.updateComplaintStatus = async (req, res) => {
    try {
        if (!req.body || !req.body.status) {
            return res.status(400).json({ 
                success: false, 
                message: "Please provide a status (e.g., 'Resolved') in the JSON body" 
            });
        }

        const { status } = req.body;

        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id, 
            { status }, 
            { new: true, runValidators: true }
        );

        if (!complaint) {
            return res.status(404).json({ success: false, message: "Complaint not found" });
        }

        res.status(200).json({ success: true, data: complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getComplaintDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const complaint = await Complaint.findById(id).populate('citizen', 'name email');
        
        if (!complaint) {
            return res.status(404).json({ message: "Grievance not found" });
        }
        
        res.status(200).json(complaint);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};