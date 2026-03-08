const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');
const { protect, authorize } = require('../middleware/authMiddleware');

// 🍷 Protect these routes for 'teacher' role only
router.use(protect);
router.use(authorize('teacher'));

// 🍇 Dashboard & KPI Registry
// GET http://localhost:3000/api/teacher/dashboard
router.get('/dashboard', teacherController.getTeacherDashboard);

// 🍇 Academic Application History (Used for the "My Applied" Tab)
// GET http://localhost:3000/api/teacher/applications
router.get('/applications', teacherController.getTeacherApplications);

// 🍇 Interview & Review Cellar
// GET http://localhost:3000/api/teacher/interviews
router.get('/interviews', teacherController.getTeacherInterviews);

// 🍇 Shortlisted/Saved Jobs Cellar
// 🍷 NEW: Retrieve jobs Mohan has bookmarked for future vintage consideration
// GET http://localhost:3000/api/teacher/shortlisted
router.get('/shortlisted', teacherController.getShortlistedJobs);

// 🍇 Teacher Profile Settings
// 🍷 Retrieve and Refine academic professional merits
// GET & PUT http://localhost:3000/api/teacher/profile
router.get('/profile', teacherController.getProfile);
router.put('/profile', teacherController.updateProfile);

module.exports = router;