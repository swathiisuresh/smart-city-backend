const Complaint = require('../models/Complaint');
const Permit = require('../models/Permit');
const User = require('../models/User');
const Department = require('../models/Department');
const Notifications = require('../models/Notification');

exports.assignTask = async (req, res) => {
    const { taskId, officerId, type } = req.body; 

    try {
        const Model = type === 'permit' ? Permit : Complaint;

        const updatedTask = await Model.findByIdAndUpdate(
            taskId, 
            { assignedOfficer: officerId }, 
            { new: true }
        ).populate('assignedOfficer', 'name role'); 

        if (!updatedTask) {
            return res.status(404).json({ success: false, message: "Task not found" });
        }

        res.status(200).json({
            success: true,
            message: `Task successfully assigned to officer`,
            data: updatedTask
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.getAvailableOfficers = async (req, res) => {
    try {
        const officers = await User.find({ role: 'officer' }).select('name email _id');
        res.status(200).json({ success: true, data: officers });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .populate('department', 'name') 
            .select('-password');
        res.status(200).json({ success: true, data: users });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateUserStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const user = await User.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.createDepartment = async (req, res) => {
    const { name, description } = req.body;
    try {
        // Check if dept already exists
        const existing = await Department.findOne({ name });
        if (existing) {
            return res.status(400).json({ message: "Bureau already exists" });
        }

        const newDept = new Department({ name, description });
        await newDept.save();
        
        res.status(201).json({ success: true, data: newDept });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

exports.getDepartments = async (req, res) => {
    try {
        
        const departments = await Department.find();
                const deptsWithCounts = await Promise.all(departments.map(async (dept) => {
            const count = await User.countDocuments({ department: dept._id });
            return { ...dept._doc, officerCount: count };
        }));

        res.status(200).json({ success: true, data: deptsWithCounts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateUserDepartment = async (req, res) => {
    const { userId } = req.params;
    const { departmentId } = req.body;
    try {
        const user = await User.findByIdAndUpdate(
            userId, 
            { department: departmentId || null }, 
            { new: true }
        ).populate('department');
        
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.assignOfficerToComplaint = async (req, res) => {
    const { complaintId } = req.params;
    const { officerId } = req.body;
    try {
        const updated = await Complaint.findByIdAndUpdate(
            complaintId,
            { assignedOfficer: officerId || null },
            { new: true }
        ).populate('assignedOfficer');

        // 2. Create a notification for that officer
        const newNotification = new Notifications({
            recipientId: officerId,
            complaintId: complaintId,
            message: `New Assignment: ${updatedComplaint.title}. Please review and resolve.`
        });
        await newNotification.save();

        res.status(200).json({ message: "Officer assigned and notified", updatedComplaint });
        
        res.status(200).json({ success: true, data: updated });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// exports.assignComplaintToOfficer = async (req, res) => {
//     const { complaintId } = req.params;
//     const { officerId } = req.body; // ID of the officer selected from a dropdown

//     try {
//         // 1. Update the complaint with the officer's ID
//         const updatedComplaint = await Complaints.findByIdAndUpdate(
//             complaintId,
//             { assignedOfficer: officerId, status: 'Assigned' },
//             { new: true }
//         );

//         // 2. Create a notification for that officer
//         const newNotification = new Notifications({
//             recipientId: officerId,
//             complaintId: complaintId,
//             message: `New Assignment: ${updatedComplaint.title}. Please review and resolve.`
//         });
//         await newNotification.save();

//         res.status(200).json({ message: "Officer assigned and notified", updatedComplaint });
//     } catch (err) {
//         res.status(500).json("Error assigning task");
//     }
// };

exports.getAdminStats = async (req, res) => {
    try {
        const [totalUsers, appPermits, pendPermits, resComplaints, pendComplaints] = await Promise.all([
            User.countDocuments({ role: 'citizen' }),
            Permit.countDocuments({ status: 'Approved' }),
            Permit.countDocuments({ status: 'Pending' }),
            Complaint.countDocuments({ status: 'Resolved' }),
            Complaint.countDocuments({ status: 'Pending' })
        ]);

        res.status(200).json({
            totalUsers,
            approvedPermits: appPermits,
            pendingPermits: pendPermits,
            resolvedComplaints: resComplaints,
            pendingComplaints: pendComplaints
        });
    } catch (error) {
        res.status(500).json({ message: "Analytics fetch failed" });
    }
};