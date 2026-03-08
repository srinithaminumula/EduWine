const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const profileController = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

// 🍷 Configure Storage Registry for Portraits and Institutional Branding
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Ensure this folder exists in your backend root
  },
  filename: (req, file, cb) => {
    // Save with a unique name based on User ID and field name to prevent overwriting
    cb(null, `${file.fieldname}-${req.user.id}-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage: storage });

// --- 🍷 SCHOLAR / STUDENT ROUTES ---

// 🍷 GET http://localhost:3000/api/profile
router.get('/', protect, profileController.getProfile);

// 🍷 PUT http://localhost:3000/api/profile/update
// Handles the "profileImage" file field for scholars
router.put('/update', protect, upload.single('profileImage'), profileController.updateProfile);

// --- 🏛️ INSTITUTION / EMPLOYER ROUTES ---

// 🍷 GET http://localhost:3000/api/profile/employer
// Fetches organization merits and communication vault settings
router.get('/employer', protect, profileController.getEmployerProfile);

// 🍷 PUT http://localhost:3000/api/profile/employer/update
// Handles dual-file upload for Institution Logo and Campus Cover
router.put(
  '/employer/update', 
  protect, 
  upload.fields([
    { name: 'logo', maxCount: 1 }, 
    { name: 'cover', maxCount: 1 }
  ]), 
  profileController.updateEmployerProfile
);

module.exports = router;