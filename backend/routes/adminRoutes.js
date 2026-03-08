const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// 🏛️ Chancellor Dashboard Data Route
// 🍷 Provides main cards, scholar stats, and recent updates for the home terminal
router.get('/dashboard', adminController.getDashboardStats);

// 📜 Recent Activity Feed
// 🍷 Fetches the most recent registry updates
router.get('/recent-activity', adminController.getRecentActivity);

// 📊 Scholar Statistics Registry
// 🍷 Focused data for candidates, HR users, and employee counts
router.get('/scholar-stats', adminController.getDashboardStats);

// 🔒 Users Management Registry
// 🏛️ ALIGNED: Calls the function to list all registered members
router.get('/users', adminController.getAllUsers);

// 🔨 Registry Governance: Update User
// 🍷 Allows the Chancellor to refine names or roles
router.put('/users/:id', adminController.updateUser);

// 🔨 Registry Governance: Delete User
// 🍷 Irreversibly decants a profile from the registry
router.delete('/users/:id', adminController.deleteUser);

// 💼 Jobs Management Registry
// 🏛️ ALIGNED: Calls the function to list all job postings in the cellar
router.get('/jobs', adminController.getAllJobs);

// 🏢 Employers Management Registry
// 🏛️ ALIGNED: Calls the function to filter only institutional accounts
router.get('/employers', adminController.getAllEmployers);

module.exports = router;