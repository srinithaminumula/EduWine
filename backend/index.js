// backend/index.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const fs = require('fs'); // 🍷 NEW: Required for directory checks
const path = require('path'); // 🍷 NEW: Required for path joining
require('dotenv').config();

// Import the Database Connection and Registry Routes
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const profileRoutes = require('./routes/profileRoutes'); 
// 🍷 NEW: Import the Employer Registry Routes
const employerRoutes = require('./routes/employerRoutes');
// 🍷 NEW: Import the Teacher Registry Routes
const teacherRoutes = require('./routes/teacherRoutes');
// 🍷 NEW: Import the Tutor Registry Routes
const tutorRoutes = require('./routes/tutorRoutes'); // 🏛️ FIXED: Imported to resolve 404
// 🍷 NEW: Import the Job/Cellar Registry Routes
const jobRoutes = require('./routes/jobRoutes');
// 🍷 NEW: Import the Home Registry Routes
const homeRoutes = require('./routes/homeRoutes');
// 🏛️ NEW: Import the Admin/Chancellor Registry Routes to fix dashboard 404s
const adminRoutes = require('./routes/adminRoutes'); 

const app = express();
const PORT = process.env.PORT || 3000;

// 🍷 AUTO-CELLAR: Ensure the uploads folder exists to prevent ENOENT errors
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
  console.log("🏛️  Uploads directory decanted successfully.");
}

// Institutional Middleware
app.use(helmet()); 
app.use(cors()); // Allows React on 5173/5174 to talk to this server
app.use(morgan('dev')); 
app.use(express.json()); 

// 🍷 Static Registry: Serve portraits, logos, and covers so the frontend can see them
app.use('/uploads', express.static('uploads'));

// 🍷 Verification: Ensure the PostgreSQL Cellar is open
app.get('/api/health', async (req, res) => {
  try {
    const result = await db.query('SELECT NOW()');
    res.json({ status: "Online", registry: "Connected", time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ status: "Offline", error: "Database connection failed." });
  }
});

// 🍷 Mount the Authentication Registry
app.use('/api/auth', authRoutes);

// 🍷 Mount the Student Dashboard Registry
app.use('/api/student', studentRoutes);

// 🍷 Mount the Profile Settings Registry (Handles Scholar & Institutional Profiles)
app.use('/api/profile', profileRoutes);

// 🍷 Mount the Employer Command Center Registry
app.use('/api/employer', employerRoutes);

// 🍷 Mount the Teacher Command Center Registry
app.use('/api/teacher', teacherRoutes);

// 🍷 Mount the Tutor Command Center Registry
app.use('/api/tutor', tutorRoutes); // 🏛️ FIXED: Mounted to enable /api/tutor/dashboard

// 🍷 Mount the Admin/Chancellor Dashboard Registry
app.use('/api/admin', adminRoutes);

// 🍷 Mount the Jobs Registry (The Cellar)
app.use('/api/jobs', jobRoutes);

// 🍷 Mount the Home Registry (Dashboard Summary)
app.use('/api/home', homeRoutes);

// Base Route for Verification
app.get('/', (req, res) => {
  res.json({ message: "Welcome to the EduWine Institutional API Registry." });
});

// Start the Server
app.listen(PORT, () => {
  console.log(`🍷 Cellar door is open at http://localhost:${PORT}`);
  console.log(`🏛️  Registry Database: ${process.env.DB_NAME}`);
});