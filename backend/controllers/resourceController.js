const db = require('../config/db');

exports.getVaultMaterials = async (req, res) => {
  try {
    const { courseFilter, search } = req.query;
    let query = 'SELECT * FROM course_materials WHERE 1=1';
    const params = [];

    // 🍷 Filter by Course Name (from your dropdown)
    if (courseFilter && courseFilter !== 'All') {
      params.push(courseFilter.toUpperCase());
      query += ` AND course_name = $${params.length}`;
    }

    // 🍷 Search by keywords in titles
    if (search) {
      params.push(`%${search}%`);
      query += ` AND title ILIKE $${params.length}`;
    }

    query += ' ORDER BY upload_date DESC';

    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Error accessing the decanted knowledge vault." });
  }
};