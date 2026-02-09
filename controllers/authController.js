const User = require('../models/User');
const jwt = require('jsonwebtoken');
// const { OAuth2Client } = require('google-auth-library');
// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
// const jwt = require('jsonwebtoken');
// Register
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const newUser = await User.create({ name, email, password, role });
        
        res.status(201).json({
            message: "User registered successfully",
            user: { id: newUser._id, name: newUser.name, role: newUser.role }
        });
    } catch (error) {
        res.status(500).json({ message: "Registration failed", error: error.message });
    }
};

// Login
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (user && user.password === password) { // Simple check for now
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
            res.status(200).json({
                message: "Login successful",
                token,
                user: { id: user._id, name: user.name, role: user.role }
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        res.status(500).json({ message: "Login failed", error: error.message });
    }
};

// google login
exports.googleLogin = async (req, res) => {
    const { email, name, picture } = req.body; // Sent from frontend after decoding
    try {
        let user = await users.findOne({ email });

        if (!user) {
            // Register as new user if they don't exist
            user = new users({
                username: name,
                email,
                password: "google-auth-user", // placeholder
                profile: picture,
                role: "citizen"
            });
            await user.save();
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
        res.status(200).json({ user, token });
    } catch (err) {
        res.status(500).json("Google Auth Failed on Server");
    }
};

exports.editUser = async (req, res) => {
    const userId = req.payload; // From your JWT middleware
    const { username, email, phone, address, postalCode } = req.body;

    try {
        const updatedUser = await users.findByIdAndUpdate(
            { _id: userId },
            { username, email, phone, address, postalCode },
            { new: true } // Returns the updated document
        );
        await updatedUser.save();
        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(401).json(err);
    }
}

exports.updateProfile = async (req, res) => {
    const { username, email, phone, address, postalCode } = req.body;
    const userId = req.payload; // Usually extracted from JWT middleware

    try {
        const updatedUser = await users.findByIdAndUpdate(
            { _id: userId },
            { 
              username, // This updates the name in DB
              phone, 
              address, 
              postalCode 
            },
            { new: true } // Returns the updated document
        );

        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(401).json("Update Failed: " + err);
    }
};

// exports.googleLogin = async (req, res) => {
//     const { token } = req.body;
//     try {
//         const ticket = await client.verifyIdToken({
//             idToken: token,
//             audience: process.env.GOOGLE_CLIENT_ID
//         });
//         const { email, name, picture } = ticket.getPayload();

//         let user = await users.findOne({ email });

//         if (!user) {
//             // New user registration via Google
//             user = new users({
//                 username: name,
//                 email,
//                 password: Math.random().toString(36).slice(-10), // Random password
//                 profile: picture,
//                 role: "citizen" // Default role
//             });
//             await user.save();
//         }

//         const appToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
//         res.status(200).json({ user, token: appToken });

//     } catch (err) {
//         res.status(401).json("Google verification failed");
//     }
// };
