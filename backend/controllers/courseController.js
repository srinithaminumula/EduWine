const db = require('../config/db');

exports.getAllCourses = async (req, res) => {
  try {
    const { category, level, search } = req.query;
    let query = 'SELECT * FROM courses WHERE 1=1';
    const params = [];

    // 🍷 Filter by Category
    if (category && category !== 'All Category') {
      params.push(category.replace(' Category', ''));
      query += ` AND category = $${params.length}`;
    }

    // 🍷 Filter by Level
    if (level && level !== 'All Level') {
      params.push(level.replace(' Level', ''));
      query += ` AND level = $${params.length}`;
    }

    // 🍷 Search Functionality
    if (search) {
      params.push(`%${search}%`);
      query += ` AND (title ILIKE $${params.length} OR instructor ILIKE $${params.length})`;
    }

    query += ' ORDER BY created_at DESC';

    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Error corking the course cellar." });
  }
};