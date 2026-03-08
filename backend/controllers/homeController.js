const pool = require('../config/db');

const getHomeSummary = async (req, res) => {
    try {
        // 🍷 Query 1: Grouping by 'job_type' and aliasing as 'category'
        // This resolves the "column category does not exist" error.
        const categoryCounts = await pool.query(`
            SELECT job_type as category, COUNT(*)::int as count 
            FROM jobs 
            WHERE status ILIKE 'active' 
            GROUP BY job_type
        `);

        // 🍷 Query 2: Fetching the 3 most recent active jobs for the home dashboard
        const eliteOpenings = await pool.query(`
            SELECT *, job_title AS title 
            FROM jobs 
            WHERE status ILIKE 'active' 
            ORDER BY created_at DESC 
            LIMIT 3
        `);

        res.json({
            success: true,
            categories: categoryCounts.rows,
            featured: eliteOpenings.rows
        });
    } catch (err) {
        console.error("Home API Error:", err.message);
        res.status(500).json({ 
            success: false, 
            error: err.message 
        });
    }
};

module.exports = { getHomeSummary };