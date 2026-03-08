const db = require('../config/db');

// 🍷 Fetch Teacher Dashboard Data
exports.getTeacherDashboard = async (req, res) => {
  try {
    const teacherId = req.user.id; // From JWT protect middleware

    // 1. Fetch KPI Stats (Applied, Shortlisted, Interviews, Views)
    const statsQuery = `
      SELECT 
        (SELECT COUNT(*) FROM applications WHERE user_id = $1) as applied_count,
        (SELECT COUNT(*) FROM applications WHERE user_id = $1 AND LOWER(status) = 'shortlisted') as shortlisted_count,
        (SELECT COUNT(*) FROM interviews i JOIN applications a ON i.application_id = a.id WHERE a.user_id = $1) as interview_count,
        (SELECT COALESCE(profile_views, 0) FROM users WHERE id = $1) as profile_views;
    `;

    // 2. Fetch Recent Applications with Institution details
    const recentAppsQuery = `
      SELECT 
        a.id,
        j.job_title,
        j.location,
        e.institution_name as institution,
        a.status,
        TO_CHAR(a.applied_at, 'DD Mon YYYY') as applied_date,
        CASE 
          WHEN a.applied_at > NOW() - INTERVAL '1 day' THEN 'Today'
          WHEN a.applied_at > NOW() - INTERVAL '7 days' THEN 
            EXTRACT(DAY FROM (NOW() - a.applied_at))::text || ' days ago'
          ELSE TO_CHAR(a.applied_at, 'DD Mon')
        END as time_ago
      FROM applications a
      JOIN jobs j ON a.job_id = j.id
      JOIN employer_profiles e ON j.employer_id = e.employer_id
      WHERE a.user_id = $1
      ORDER BY a.applied_at DESC
      LIMIT 3;
    `;

    // 3. Profile Maturity Calculation
    const maturityQuery = `
      SELECT COALESCE(profile_maturity_score, 0) as maturity 
      FROM users 
      WHERE id = $1;
    `;

    const stats = await db.query(statsQuery, [teacherId]);
    const recentApps = await db.query(recentAppsQuery, [teacherId]);
    const maturity = await db.query(maturityQuery, [teacherId]);

    res.json({
      kpis: {
        applied: stats.rows[0].applied_count,
        shortlisted: stats.rows[0].shortlisted_count,
        interviews: stats.rows[0].interview_count,
        views: stats.rows[0].profile_views
      },
      recentApplications: recentApps.rows,
      profileMaturity: maturity.rows[0]?.maturity || 0
    });

  } catch (err) {
    console.error("Teacher Dashboard Error:", err.message);
    res.status(500).json({ message: "Error decanting your academic merits." });
  }
};

// 🍷 Fetch scheduled interviews for the teacher
exports.getTeacherInterviews = async (req, res) => {
  const teacherId = req.user.id;
  try {
    const result = await db.query(
      `SELECT i.id, j.job_title as role, ep.institution_name as institution,
              TO_CHAR(i.scheduled_date, 'DD Mon YYYY') as date,
              TO_CHAR(i.scheduled_date, 'HH12:MI AM') as time,
              i.format, i.meeting_link
       FROM interviews i
       JOIN applications a ON i.application_id = a.id
       JOIN jobs j ON a.job_id = j.id
       JOIN employer_profiles ep ON j.employer_id = ep.employer_id
       WHERE a.user_id = $1
       ORDER BY i.scheduled_date ASC`,
      [teacherId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Interview Retrieval Error:", err.message);
    res.status(500).json({ message: "Error opening the interview vault." });
  }
};

// 🍷 Retrieve the full history of submitted academic applications
exports.getTeacherApplications = async (req, res) => {
  const teacherId = req.user.id;
  try {
    const result = await db.query(
      `SELECT 
        a.id, 
        j.job_title, 
        e.institution_name as institution, 
        j.location, 
        j.salary_range,
        a.status, 
        TO_CHAR(a.applied_at, 'YYYY-MM-DD') as applied_date
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       JOIN employer_profiles e ON j.employer_id = e.employer_id
       WHERE a.user_id = $1
       ORDER BY a.applied_at DESC`,
      [teacherId]
    );

    const stats = {
      total: result.rows.length,
      underReview: result.rows.filter(app => app.status.toLowerCase() === 'under review').length,
      shortlisted: result.rows.filter(app => app.status.toLowerCase() === 'shortlisted').length,
      interviews: result.rows.filter(app => app.status.toLowerCase() === 'interview').length
    };

    res.json({
      stats,
      applications: result.rows
    });
  } catch (err) {
    console.error("Application Retrieval Error:", err.message);
    res.status(500).json({ message: "Error retrieving your academic application history." });
  }
};

// 🍷 Fetch Current Teacher Profile Merits
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await db.query(
      `SELECT full_name, email, phone_number, highest_qualification, 
              subject_specialization as specialization, 
              teaching_experience as experience, 
              current_institution as current_city, 
              online_interest as interested_in_teaching
       FROM users WHERE id = $1`,
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Scholar not found in registry." });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Profile Retrieval Error:", err.message);
    res.status(500).json({ message: "Error decanting profile merits." });
  }
};

// 🍷 Refine Vintage Profile Professional Details
exports.updateProfile = async (req, res) => {
  const { 
    full_name, 
    phone_number, 
    highest_qualification, 
    subject_specialization, 
    teaching_experience, 
    current_institution, 
    online_interest 
  } = req.body;

  try {
    const userId = req.user.id;
    
    await db.query(
      `UPDATE users SET 
        full_name = $1, 
        phone_number = $2, 
        highest_qualification = $3, 
        subject_specialization = $4, 
        teaching_experience = $5, 
        current_institution = $6, 
        online_interest = $7 
        WHERE id = $8`,
      [full_name, phone_number, highest_qualification, subject_specialization, teaching_experience, current_institution, online_interest, userId]
    );

    res.json({ message: "Vintage profile successfully refined." });
  } catch (err) {
    console.error("Profile Update Error:", err.message);
    res.status(500).json({ message: "Error refining academic merits." });
  }
};

// 🍷 NEW: Retrieve jobs Mohan has saved/shortlisted
exports.getShortlistedJobs = async (req, res) => {
  const teacherId = req.user.id;
  try {
    const result = await db.query(
      `SELECT sj.id, j.job_title, ep.institution_name as institution, 
              j.location, j.salary_range,
              TO_CHAR(sj.saved_at, 'DD Mon YYYY') as saved_date
       FROM shortlisted_jobs sj
       JOIN jobs j ON sj.job_id = j.id
       JOIN employer_profiles ep ON j.employer_id = ep.employer_id
       WHERE sj.user_id = $1
       ORDER BY sj.saved_at DESC`,
      [teacherId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Shortlist Retrieval Error:", err.message);
    res.status(500).json({ message: "Error opening your saved jobs cellar." });
  }
};