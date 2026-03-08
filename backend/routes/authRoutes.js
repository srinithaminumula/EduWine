const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// 🍇 Route for Member Registration
// 🍷 Maps to the "Begin Your Scholarship" form for Teachers and Employers
// POST http://localhost:3000/api/auth/register
router.post('/register', authController.register);

// 🍇 Route for Member Login
// 🍷 Maps to the "Chancellor Login" portal for all institutional roles
// POST http://localhost:3000/api/auth/login
router.post('/login', authController.login);

// 🍇 Route for Refining Institutional Credentials
// 🍷 Secured with protect middleware to verify the user's identity before fermentation
// PUT http://localhost:3000/api/auth/change-password
router.put('/change-password', protect, authController.changePassword);

// 🍇 Route for Permanent Institutional Termination
// 🍷 Irreversibly removes the institutional presence from the PostgreSQL registry
// DELETE http://localhost:3000/api/auth/delete-profile
router.delete('/delete-profile', protect, authController.deleteProfile);

module.exports = router;