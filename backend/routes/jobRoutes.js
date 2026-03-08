const express = require('express');
const router = express.Router();
const pool = require('../config/db'); // 🍷 Database connection
const { getBrowseCellarJobs } = require('../controllers/jobController');

// 🍷 1. The Cellar Registry Route (Browse Jobs)
// GET /api/jobs/browse
router.get('/browse', getBrowseCellarJobs);

// ⭐ 2. The Bookmark Toggle Route (Star Button)
// POST /api/jobs/save
router.post('/save', async (req, res) => {
    const { jobId, userId } = req.body;

    if (!userId || !jobId) {
        return res.status(400).json({ success: false, message: "Identification required for the cellar registry." });
    }

    try {
        // 🍷 NOTE: Ensure your table uses 'teacher_id'. If it uses 'user_id', change it below.
        const existing = await pool.query(
            'SELECT * FROM saved_jobs WHERE job_id = $1 AND teacher_id = $2',
            [jobId, userId]
        );

        if (existing.rows.length > 0) {
            await pool.query('DELETE FROM saved_jobs WHERE job_id = $1 AND teacher_id = $2', [jobId, userId]);
            return res.json({ success: true, message: "Removed from your collection." });
        } else {
            await pool.query('INSERT INTO saved_jobs (job_id, teacher_id) VALUES ($1, $2)', [jobId, userId]);
            return res.json({ success: true, message: "Saved to your private cellar." });
        }
    } catch (err) {
        console.error("🍷 Bookmark Error:", err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

// 🏛️ 3. The Express Interest Route (Application Button)
// POST /api/jobs/apply
router.post('/apply', async (req, res) => {
    const { jobId, userId } = req.body;

    // Check for missing data
    if (!userId || !jobId || userId === 'undefined') {
        return res.status(400).json({ success: false, message: "Scholar ID and Role ID required. Please ensure you are logged in." });
    }

    try {
        // 🍷 NOTE: Verify if your table column is 'teacher_id' or 'user_id'
        const checkApplication = await pool.query(
            'SELECT * FROM applications WHERE job_id = $1 AND teacher_id = $2',
            [jobId, userId]
        );

        if (checkApplication.rows.length > 0) {
            return res.status(400).json({ success: false, message: "Your merit is already being reviewed for this role." });
        }

        await pool.query(
            'INSERT INTO applications (job_id, teacher_id, status) VALUES ($1, $2, $3)',
            [jobId, userId, 'applied']
        );

        res.json({ success: true, message: "Interest expressed successfully." });
    } catch (err) {
        console.error("🍷 Application Error:", err.message);
        // Sending the specific DB error helps you debug in the frontend pop-up
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;