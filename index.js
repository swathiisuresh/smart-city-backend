const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const permitRoutes = require('./routes/permitRoute');
const adminRoutes = require('./routes/adminRoutes');
const officerRoutes = require('./routes/officerRoute');
const paymentRoutes = require('./routes/paymentRoute');
dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); 
// If you plan to send large PDFs, you might eventually need:
// app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static Folder - Public access to blueprints
app.use('/uploads', express.static('uploads'));
// Routes
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/permits', permitRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/officer', officerRoutes);
app.use('/api/payments', paymentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

app.get('/', (req, res) => {
    res.send('Smart City Server is Running...');
});