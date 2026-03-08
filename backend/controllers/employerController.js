const db = require('../config/db');

// 🍷 Fetch Employer Dashboard Data
exports.getEmployerDashboard = async (req, res) => {
  try {
    const employerId = req.user.id; // From JWT protect middleware

    // 1. Fetch KPI Stats (Active Postings, Total Applicants, Shortlisted, Interviews)
    const statsQuery = `
      SELECT 
        (SELECT COUNT(*) FROM jobs WHERE employer_id = $1) as active_postings,
        (SELECT COUNT(*) FROM applications a JOIN jobs j ON a.job_id = j.id WHERE j.employer_id = $1) as total_applicants,
        (SELECT COUNT(*) FROM applications a JOIN jobs j ON a.job_id = j.id WHERE j.employer_id = $1 AND LOWER(a.status) = 'shortlisted') as shortlisted,
        (SELECT COUNT(*) 
         FROM interviews i 
         JOIN applications a ON i.application_id = a.id 
         JOIN jobs j ON a.job_id = j.id 
         WHERE j.employer_id = $1) as scheduled_interviews;
    `;

    // 2. Fetch Recent Talent Applicants (The Central List)
    const applicantsQuery = `
      SELECT 
        a.id,
        u.full_name AS applicant_name,
        j.job_title AS job_title,
        a.status,
        TO_CHAR(a.applied_at, 'DD Mon YYYY') AS applied_time,
        LEFT(u.full_name, 1) || RIGHT(u.full_name, 1) AS avatar
      FROM applications a
      JOIN users u ON a.teacher_id = u.id
      JOIN jobs j ON a.job_id = j.id
      WHERE j.employer_id = $1
      ORDER BY a.applied_at DESC
      LIMIT 3;
    `;

    // 3. Institutional Presence (Profile Maturity)
    const presenceQuery = `
      SELECT COALESCE(profile_completion_score, 0) AS presence 
      FROM employer_profiles 
      WHERE employer_id = $1;
    `;

    const stats = await db.query(statsQuery, [employerId]);
    const applicants = await db.query(applicantsQuery, [employerId]);
    const presence = await db.query(presenceQuery, [employerId]);

    // 🍷 Returning unified response mapped to HRDashboard.jsx
    res.json({
      kpis: stats.rows[0] || {
        active_postings: 0,
        total_applicants: 0,
        shortlisted: 0,
        scheduled_interviews: 0
      },
      recentTalent: applicants.rows,
      institutionalPresence: presence.rows[0]?.presence || 0
    });

  } catch (err) {
    console.error("Employer Dashboard Error:", err.message);
    res.status(500).json({ message: "Error decanting institutional command data." });
  }
};

// 🍷 Officially archive a new vacancy in the registry
exports.postNewJob = async (req, res) => {
  // 🍷 REFINED: Added 'title' as a fallback to catch frontend variations
  const { jobTitle, title, description, location, salary, jobType, experience, board, gradeLevel } = req.body;
  const employerId = req.user.id;

  // 🍷 Ensure we have a valid title before attempting the database insert
  const finalTitle = jobTitle || title;

  try {
    if (!finalTitle) {
      return res.status(400).json({ message: "Registry Error: job_title cannot be null." });
    }

    // 🍷 UPDATED: Explicitly adding 'active' status for immediate visibility
    await db.query(
      `INSERT INTO jobs (
        employer_id, 
        job_title, 
        description, 
        location, 
        salary, 
        job_type, 
        experience_level, 
        educational_board, 
        grade_level,
        status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'active')`,
      [employerId, finalTitle, description, location, salary, jobType, experience, board, gradeLevel]
    );

    res.status(201).json({ message: "Academic vacancy officially published to the cellar." });
  } catch (err) {
    console.error("Job Archive Error:", err.message);
    res.status(500).json({ message: `Error archiving institutional vacancy: ${err.message}` });
  }
};

// 🍷 Update an existing job posting
exports.updateJob = async (req, res) => {
  const { id } = req.params;
  const { title, location, type, status } = req.body;
  const employerId = req.user.id;

  try {
    await db.query(
      `UPDATE jobs SET job_title = $1, location = $2, job_type = $3, status = $4 
       WHERE id = $5 AND employer_id = $6`,
      [title, location, type, status, id, employerId]
    );
    res.json({ message: "Institutional role refined successfully." });
  } catch (err) {
    console.error("Job Update Error:", err.message);
    res.status(500).json({ message: "Error refining the role." });
  }
};

// 🍷 Remove a job posting from the registry
exports.deleteJob = async (req, res) => {
  const { id } = req.params;
  const employerId = req.user.id;

  try {
    await db.query(`DELETE FROM jobs WHERE id = $1 AND employer_id = $2`, [id, employerId]);
    res.json({ message: "Role decanted from the cellar." });
  } catch (err) {
    console.error("Job Deletion Error:", err.message);
    res.status(500).json({ message: "Error removing the role." });
  }
};

// 🍷 Retrieves the archived list of postings for editing or closure
exports.getEmployerJobs = async (req, res) => {
  const employerId = req.user.id;
  try {
    const result = await db.query(
      `SELECT j.*, 
       (SELECT COUNT(*) FROM applications WHERE job_id = j.id) as applicant_count
       FROM jobs j 
       WHERE employer_id = $1 
       ORDER BY created_at DESC`,
      [employerId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Job Retrieval Error:", err.message);
    res.status(500).json({ message: "Error accessing the job cellar." });
  }
};

// 🍷 Accesses the full registry of scholars who have applied
exports.getAllApplicants = async (req, res) => {
  const employerId = req.user.id;
  try {
    const result = await db.query(
      `SELECT a.id, u.full_name as name, u.email, j.job_title as role, a.status,
              TO_CHAR(a.applied_at, 'DD Mon YYYY') as applied_date,
              'Academic Merit' AS qualification 
       FROM applications a
       JOIN users u ON a.teacher_id = u.id
       JOIN jobs j ON a.job_id = j.id
       WHERE j.employer_id = $1
       ORDER BY a.applied_at DESC`,
      [employerId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Applicant Registry Error:", err.message);
    res.status(500).json({ message: "Error accessing the talent registry." });
  }
};

// 🍷 Refines the status of an applicant
exports.updateApplicationStatus = async (req, res) => {
  const { applicationId, status } = req.body;
  try {
    await db.query(
      `UPDATE applications SET status = $1 WHERE id = $2`,
      [status, applicationId]
    );
    res.json({ message: "Applicant status successfully refined." });
  } catch (err) {
    console.error("Status Update Error:", err.message);
    res.status(500).json({ message: "Error refining applicant status." });
  }
};

// 🍷 Fetch Merit Shortlist (Review top educators)
exports.getShortlistedApplicants = async (req, res) => {
  const employerId = req.user.id;
  try {
    const result = await db.query(
      `SELECT a.id, u.full_name as name, j.job_title as role, a.status,
              TO_CHAR(a.applied_at, 'DD Mon YYYY') as date
       FROM applications a
       JOIN users u ON a.teacher_id = u.id
       JOIN jobs j ON a.job_id = j.id
       WHERE j.employer_id = $1 AND LOWER(a.status) = 'shortlisted'
       ORDER BY a.applied_at DESC`,
      [employerId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Shortlist Retrieval Error:", err.message);
    res.status(500).json({ message: "Error decanting the merit shortlist." });
  }
};

// 🍷 Archive a new institutional review schedule
exports.scheduleInterview = async (req, res) => {
  const { applicationId, date, time, lead, format } = req.body;
  try {
    const meetLink = `https://meet.google.com/new`; 
    const scheduledTimestamp = `${date} ${time}`;

    await db.query(
      `INSERT INTO interviews (application_id, scheduled_date, interviewer_name, format, meeting_link)
       VALUES ($1, $2, $3, $4, $5)`,
      [applicationId, scheduledTimestamp, lead, format, meetLink]
    );
    res.status(201).json({ message: "Institutional review officially scheduled." });
  } catch (err) {
    console.error("Interview Schedule Error:", err.message);
    res.status(500).json({ message: "Error archiving the institutional schedule." });
  }
};

// 🍷 REFINED: Joining through applications to resolve null job_id issues
exports.getInterviewSchedule = async (req, res) => {
  const employerId = req.user.id;
  try {
    const result = await db.query(
      `SELECT i.id, u.full_name as candidate, j.job_title as role,
              TO_CHAR(i.scheduled_date, 'YYYY-MM-DD') as date,
              TO_CHAR(i.scheduled_date, 'HH12:MI AM') as time,
              i.meeting_link, i.interviewer_name as lead, i.format
       FROM interviews i
       JOIN applications a ON i.application_id = a.id
       JOIN jobs j ON a.job_id = j.id  
       JOIN users u ON a.teacher_id = u.id
       WHERE j.employer_id = $1
       ORDER BY i.scheduled_date ASC`,
      [employerId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Schedule Retrieval Error:", err.message);
    res.status(500).json({ message: "Error opening the schedule box." });
  }
};

// 🍷 Remove an institutional review from the cellar
exports.deleteInterview = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query(`DELETE FROM interviews WHERE id = $1`, [id]);
    res.json({ message: "Institutional review successfully removed from the registry." });
  } catch (err) {
    console.error("Interview Deletion Error:", err.message);
    res.status(500).json({ message: "Error decanting the record from the registry." });
  }
};

// 🍷 Fetch Disbursements (Payment records)
exports.getPaymentRecords = async (req, res) => {
  const employerId = req.user.id;
  try {
    const result = await db.query(
      `SELECT p.id, p.transaction_id, p.amount, p.status,
              TO_CHAR(p.created_at, 'DD Mon YYYY') as date,
              j.job_title as reference
       FROM payments p
       JOIN jobs j ON p.job_id = j.id
       WHERE j.employer_id = $1
       ORDER BY p.created_at DESC`,
      [employerId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Disbursement Error:", err.message);
    res.status(500).json({ message: "Error retrieving institutional payment records." });
  }
};