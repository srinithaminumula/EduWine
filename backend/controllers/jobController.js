// 🍷 FIXED: Corrected path to point to config/db.js
const pool = require('../config/db'); 

const getBrowseCellarJobs = async (req, res) => {
    try {
        const { search, location, type, isBookmarked, userId } = req.query;

        // Base Query: Fetch active jobs and check if the current user has bookmarked them
        // 🍷 NOTE: Ensure your table uses 'job_title'. If it's just 'title', remove the alias.
        let query = `
            SELECT j.*, j.job_title AS title,
            (CASE WHEN s.id IS NOT NULL THEN true ELSE false END) as is_bookmarked
            FROM jobs j
            LEFT JOIN saved_jobs s ON j.id = s.job_id AND s.teacher_id = $1
            WHERE j.status = 'active'
        `;

        // Handle cases where userId is undefined/null from the frontend
        let queryParams = [userId && userId !== 'undefined' ? userId : null];
        let paramIndex = 2;

        // 🔍 Search Bar: Filter by job_title, institution, or subject
        if (search && search.trim() !== '') {
            query += ` AND (j.job_title ILIKE $${paramIndex} OR j.institution_name ILIKE $${paramIndex} OR j.subject ILIKE $${paramIndex})`;
            queryParams.push(`%${search}%`);
            paramIndex++;
        }

        // 📍 Location Filter
        if (location && location !== 'All Locations' && location.trim() !== '') {
            query += ` AND j.location ILIKE $${paramIndex}`;
            queryParams.push(`%${location}%`);
            paramIndex++;
        }

        // 📝 Contract Type Filter (Matches frontend options like "Full-time Vintage")
        if (type && type !== 'all' && type !== 'Contract Type') {
            query += ` AND j.job_type = $${paramIndex}`;
            queryParams.push(type);
            paramIndex++;
        }

        // ⭐ Saved Interest: Only filter if user is logged in and filter is active
        if (isBookmarked === 'true' && queryParams[0] !== null) {
            query += ` AND s.id IS NOT NULL`;
        }

        query += ` ORDER BY j.created_at DESC`;

        const result = await pool.query(query, queryParams);

        res.status(200).json({
            success: true,
            count: result.rowCount,
            data: result.rows
        });
    } catch (error) {
        console.error("🍷 Cellar Error:", error);
        res.status(500).json({ 
            success: false, 
            message: "The vintage archives are currently unreachable." 
        });
    }
};

module.exports = { getBrowseCellarJobs };