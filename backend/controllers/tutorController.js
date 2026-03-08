const db = require('../config/db');

// 🍷 Dashboard: Fetch Tutor Chancellor Terminal Metrics
exports.getTutorDashboard = async (req, res) => {
  try {
    const tutorId = req.user.id; // From JWT middleware

    // 🍷 1. Fetch KPI Stats
    const statsQuery = `
      SELECT 
        (SELECT COUNT(*) FROM courses WHERE tutor_id = $1 AND status = 'active') as active_courses,
        (SELECT COUNT(*) FROM enrollments e JOIN courses c ON e.course_id = c.id WHERE c.tutor_id = $1) as total_scholars,
        (SELECT COUNT(*) FROM assessments WHERE tutor_id = $1) as assessments_hosted,
        (SELECT COALESCE(SUM(amount), 0) FROM payments p JOIN courses c ON p.course_id = c.id WHERE c.tutor_id = $1 AND p.status = 'success') as monthly_revenue;
    `;

    // 🍷 2. Fetch Learning Vault Logs (Recent Activity)
    const logsQuery = `
      SELECT * FROM (
        (SELECT 'material' as type, title, course_name, created_at FROM materials WHERE tutor_id = $1)
        UNION ALL
        (SELECT 'assessment' as type, title, course_name, created_at FROM assessments WHERE tutor_id = $1)
        UNION ALL
        (SELECT 'enrollment' as type, scholar_name as title, course_name, created_at FROM enrollments e JOIN courses c ON e.course_id = c.id WHERE c.tutor_id = $1)
      ) AS activity_logs
      ORDER BY created_at DESC 
      LIMIT 3;
    `;

    const stats = await db.query(statsQuery, [tutorId]);
    const logs = await db.query(logsQuery, [tutorId]);

    res.json({
      success: true,
      kpis: stats.rows[0] || {
        active_courses: 0,
        total_scholars: 0,
        assessments_hosted: 0,
        monthly_revenue: 0
      },
      logs: logs.rows,
      excellenceLevel: 92 
    });
  } catch (err) {
    console.error("Tutor Dashboard Error:", err.message);
    res.status(500).json({ message: "Error decanting tutor metrics." });
  }
};

// 🍷 NEW: Officially archive a new academic vintage in the registry
exports.postCourse = async (req, res) => {
  const { 
    courseTitle, 
    category, 
    academicLevel, 
    description, 
    learningOutcomes, 
    curriculumHighlights, 
    enrollmentFee, 
    duration, 
    hasCertificate 
  } = req.body;

  const tutorId = req.user.id; // From JWT protect middleware

  try {
    // 🍷 Verification: Ensure the course title is provided
    if (!courseTitle) {
      return res.status(400).json({ success: false, message: "Course Title is required for archival." });
    }

    // 🍷 UPDATED: Using snake_case for database columns to prevent "column does not exist"
    const result = await db.query(
      `INSERT INTO courses (
        tutor_id, 
        course_title, 
        category, 
        academic_level, 
        description, 
        learning_outcomes, 
        curriculum_highlights, 
        enrollment_fee, 
        duration, 
        has_certificate,
        status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'active') RETURNING *`,
      [
        tutorId, 
        courseTitle, 
        category, 
        academicLevel, 
        description, 
        learningOutcomes, 
        curriculumHighlights, 
        enrollmentFee, 
        duration, 
        hasCertificate
      ]
    );

    res.status(201).json({ 
      success: true, 
      message: "Academic vintage successfully decanted to the registry.",
      course: result.rows[0]
    });
  } catch (err) {
    console.error("Course Archive Error:", err.message);
    // 🍷 Return specific error to frontend for easier troubleshooting
    res.status(500).json({ 
      success: false, 
      message: "Registry Error: " + err.message 
    });
  }
};