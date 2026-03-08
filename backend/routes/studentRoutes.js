const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const courseController = require('../controllers/courseController'); 
const resourceController = require('../controllers/resourceController'); 
const testController = require('../controllers/testController'); // 🍷 Added for Active Assessments
const { protect } = require('../middleware/authMiddleware');

// 🍷 GET http://localhost:3000/api/student/dashboard
router.get('/dashboard', protect, studentController.getDashboardStats);

// 🍷 GET http://localhost:3000/api/student/my-courses
router.get('/my-courses', protect, studentController.getMyCourses);

// 🍷 GET http://localhost:3000/api/student/courses
// Fetches the available vintages for the "Browse Course" page
router.get('/courses', protect, courseController.getAllCourses);

// 🍷 POST http://localhost:3000/api/student/enroll
// Officially adds a course to the student's collection
router.post('/enroll', protect, studentController.enrollInCourse);

// 🍷 GET http://localhost:3000/api/student/materials
// Access the decanted knowledge and lecture materials
router.get('/materials', protect, resourceController.getVaultMaterials);

// 🍷 GET http://localhost:3000/api/student/test/:testId/questions
// Retrieves inquiries for the active assessment
router.get('/test/:testId/questions', protect, testController.getTestQuestions);

// 🍷 POST http://localhost:3000/api/student/test/submit
// Officially submits the scholar's synthesis for merit scoring
router.post('/test/submit', protect, testController.submitSynthesis);

// 🍷 GET http://localhost:3000/api/student/marks
// Retrieves the archived merit scores and test results
router.get('/marks', protect, studentController.getScholarMarks);

// 🍷 POST http://localhost:3000/api/student/feedback
// Submits scholar observations and ratings for a course vintage
router.post('/feedback', protect, studentController.submitFeedback);

// 🍷 PUT http://localhost:3000/api/student/change-password
// Refines access credentials to protect the academic registry
router.put('/change-password', protect, studentController.changePassword);

// 🍷 DELETE http://localhost:3000/api/student/delete-profile
// NEW: Permanently erases the scholar's registry and dossier
router.delete('/delete-profile', protect, studentController.deleteScholarProfile);

module.exports = router;