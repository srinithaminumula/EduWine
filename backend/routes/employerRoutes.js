const express = require('express');
const router = express.Router();
const employerController = require('../controllers/employerController');
const { protect, authorize } = require('../middleware/authMiddleware');

// 🍷 Middleware: All routes below require valid credentials AND 'employer' merits
router.use(protect);
router.use(authorize('employer'));

// 🍷 GET http://localhost:3000/api/employer/dashboard
// Synchronizes the primary Command Center stats and talent list
router.get('/dashboard', employerController.getEmployerDashboard);

// 🍷 POST http://localhost:3000/api/employer/post-job
// Allows Raju to add new vintage talent roles to the cellar
router.post('/post-job', employerController.postNewJob);

// 🍷 GET http://localhost:3000/api/employer/manage-jobs
// Retrieves the archived list of postings for editing or closure
router.get('/manage-jobs', employerController.getEmployerJobs);

// 🍷 UPDATE & DELETE Job Postings
// Necessary for the Edit and Trash actions in the Job Cellar
router.put('/update-job/:id', employerController.updateJob);
router.delete('/delete-job/:id', employerController.deleteJob);

// 🍷 GET http://localhost:3000/api/employer/applicants
// Accesses the full registry of scholars who have applied
router.get('/applicants', employerController.getAllApplicants);

// 🍷 PUT http://localhost:3000/api/employer/update-status
// Refines the status of an applicant (e.g., Shortlisted, Interview Scheduled)
router.put('/update-status', employerController.updateApplicationStatus);

// 🍷 NEW: GET http://localhost:3000/api/employer/shortlisted
// Powers the "Merit Shortlist" link in the dashboard
router.get('/shortlisted', employerController.getShortlistedApplicants);

// 🍷 NEW: Scheduling & Management Routes for Interviews
// GET: Syncs the Interview Cellar view
router.get('/interviews', employerController.getInterviewSchedule);

// 🍷 POST: Archives a new institutional review (Required for Scheduling Modal)
router.post('/schedule', employerController.scheduleInterview);

// 🍷 DELETE: Removes an institutional review from the cellar
router.delete('/interviews/:id', employerController.deleteInterview);

// 🍷 NEW: GET http://localhost:3000/api/employer/payments
// Powers the "Disbursements" link in the dashboard
router.get('/payments', employerController.getPaymentRecords);

module.exports = router;