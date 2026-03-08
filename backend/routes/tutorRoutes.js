const express = require('express');
const router = express.Router();
const tutorController = require('../controllers/tutorController');
const { protect } = require('../middleware/authMiddleware'); // Ensure Udaya is logged in

// 🍷 Dashboard: Route to decant overview metrics and logs
router.get('/dashboard', protect, tutorController.getTutorDashboard);

// 🍷 Management Registry: Routes for the institutional links in the dashboard
// These correspond to the links: /tutor/materials, /tutor/tests, and /tutor/marks
router.get('/materials', protect, (req, res) => res.json({ message: "Materials vault accessed." }));
router.get('/tests', protect, (req, res) => res.json({ message: "Assessment center accessed." }));
router.get('/marks', protect, (req, res) => res.json({ message: "Academic merit registry accessed." }));

// 🍷 Course Management: Route for "Decant New Course"
// 🏛️ UPDATED: Linked to the live postCourse controller function
router.post('/post-course', protect, tutorController.postCourse);

module.exports = router;