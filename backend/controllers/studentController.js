const db = require('../config/db');
const bcrypt = require('bcryptjs'); // 🍷 Required for security refinement

// 🍷 Fetch Dashboard Stats
exports.getDashboardStats = async (req, res) => {
  try {
    const studentId = req.user.id; // From your JWT Protect middleware

    // 1. Fetch Stats (Vintages, Lessons, Rating, Certificates)
    const statsQuery = `
      SELECT 
        (SELECT COUNT(*) FROM enrollments WHERE student_id = $1) as active_vintages,
        (SELECT COUNT(*) FROM enrollments WHERE student_id = $1 AND status = 'completed') as lessons_completed,
        scholar_rating,
        merit_certificates
      FROM student_profiles 
      WHERE student_id = $1;
    `;
    
    // 2. Fetch Continuing Studies (Progress Bars)
    // 🍷 UPDATED: Standardized to course_title and tutor_name
    const coursesQuery = `
      SELECT id, course_title, tutor_name, progress 
      FROM enrollments 
      WHERE student_id = $1 AND status = 'ongoing'
      LIMIT 2;
    `;

    // 3. Fetch Upcoming Tests
    const testsQuery = `
      SELECT id, test_name, scheduled_date 
      FROM tests 
      WHERE scheduled_date >= NOW() 
      ORDER BY scheduled_date ASC 
      LIMIT 2;
    `;

    const stats = await db.query(statsQuery, [studentId]);
    const courses = await db.query(coursesQuery, [studentId]);
    const tests = await db.query(testsQuery);

    res.json({
      stats: stats.rows[0],
      continuingStudies: courses.rows,
      upcomingTests: tests.rows
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Error fetching Scholar data." });
  }
};

// 🍷 UPDATED: Fetch My Academic Vault (Matches database keys exactly)
exports.getMyCourses = async (req, res) => {
  try {
    const userId = req.user.id; // From protect middleware

    // 🍷 Returning original column names to match pgAdmin results
    const result = await db.query(
      `SELECT 
        id, 
        course_id,
        course_title, 
        tutor_name, 
        progress, 
        total_lessons, 
        completed_lessons, 
        status,
        TO_CHAR(last_accessed, 'DD Mon YYYY') AS "lastAccessed"
       FROM enrollments 
       WHERE student_id = $1 
       ORDER BY last_accessed DESC`,
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Vault Query Error:", err.message);
    res.status(500).json({ message: "Failed to retrieve your academic collection." });
  }
};

// 🍷 Enroll in a new vintage (Purchase/Add to Vault)
exports.enrollInCourse = async (req, res) => {
  const { courseId } = req.body;
  const studentId = req.user.id;

  try {
    const courseCheck = await db.query('SELECT * FROM courses WHERE id = $1', [courseId]);
    if (courseCheck.rows.length === 0) {
      return res.status(404).json({ message: "Vintage not found in cellar." });
    }

    const course = courseCheck.rows[0];

    await db.query(
      `INSERT INTO enrollments 
        (student_id, course_id, course_title, tutor_name, total_lessons, thumbnail) 
        VALUES ($1, $2, $3, $4, $5, $6)`,
      [studentId, courseId, course.title, course.instructor, course.duration_weeks, course.thumbnail_letter]
    );

    res.status(201).json({ message: "Successfully added to your Academic Vault!" });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(400).json({ message: "You already possess this vintage." });
    }
    console.error("Enrollment error:", err.message);
    res.status(500).json({ message: "Error processing enrollment." });
  }
};

// 🍷 Fetch inquiries for the active assessment
exports.getTestQuestions = async (req, res) => {
  try {
    const { testId } = req.params;
    const result = await db.query(
      `SELECT id, question_text AS "questionText", 
              option_a AS "optionA", option_b AS "optionB", 
              option_c AS "optionC", option_d AS "optionD" 
       FROM test_questions WHERE test_id = $1 ORDER BY id ASC`,
      [testId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Inquiry retrieval error:", err.message);
    res.status(500).json({ message: "Error opening the inquiry bank." });
  }
};

// 🍷 Submit Synthesis (Calculate Score and Save)
exports.submitSynthesis = async (req, res) => {
  const { testId, answers } = req.body; 
  const studentId = req.user.id;

  try {
    const questions = await db.query(
      'SELECT id, correct_option, merit_points FROM test_questions WHERE test_id = $1', 
      [testId]
    );
    
    let totalScore = 0;
    questions.rows.forEach(q => {
      if (answers[q.id] === q.correct_option) {
        totalScore += q.merit_points;
      }
    });

    await db.query(
      'INSERT INTO test_submissions (student_id, test_id, score) VALUES ($1, $2, $3)',
      [studentId, testId, totalScore]
    );

    res.json({ message: "Synthesis submitted successfully!", score: totalScore });
  } catch (err) {
    console.error("Submission error:", err.message);
    res.status(500).json({ message: "Error finalizing your merit score." });
  }
};

// 🍷 Fetch the Scholar's Merit Registry (Marks View)
exports.getScholarMarks = async (req, res) => {
  try {
    const studentId = req.user.id; // From your JWT Protect middleware

    const result = await db.query(
      `SELECT 
        s.reference_id AS "reference",
        t.test_name AS "testName",
        c.title AS "vintage",
        s.score,
        CASE 
          WHEN s.score >= 90 THEN 'DISTINCTION'
          WHEN s.score >= 80 THEN 'HIGH MERIT'
          ELSE 'MERIT'
        END as grade,
        TO_CHAR(s.submitted_at, 'Month DD, YYYY') AS "date"
       FROM test_submissions s
       JOIN tests t ON s.test_id = t.id
       JOIN courses c ON t.course_id = c.id
       WHERE s.student_id = $1
       ORDER BY s.submitted_at DESC`,
      [studentId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Merit Registry Error:", err.message);
    res.status(500).json({ message: "Error decanting your merit records." });
  }
};

// 🍷 Submit Course Feedback (Testimonial Archival)
exports.submitFeedback = async (req, res) => {
  const { courseId, rating, comment } = req.body;
  const studentId = req.user.id;

  try {
    await db.query(
      'INSERT INTO course_feedback (student_id, course_id, rating, comment) VALUES ($1, $2, $3, $4)',
      [studentId, courseId, rating, comment]
    );
    res.status(201).json({ message: "Feedback archived in the academic vault." });
  } catch (err) {
    console.error("Feedback submission error:", err.message);
    res.status(500).json({ message: "Error preserving your testimonial." });
  }
};

// 🍷 Refine Access Credentials (Change Password)
// 🍷 UPDATED: Matches the password_hash column for security consistency
exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.id;

  try {
    const userResult = await db.query('SELECT password_hash FROM users WHERE id = $1', [userId]);
    const user = userResult.rows[0];

    const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: "The current security key is incorrect." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedBtn = await bcrypt.hash(newPassword, salt);

    await db.query('UPDATE users SET password_hash = $1 WHERE id = $2', [hashedBtn, userId]);

    res.json({ message: "Access credentials refined successfully." });
  } catch (err) {
    console.error("Security Refinement Error:", err.message);
    res.status(500).json({ message: "Error refining your security keys." });
  }
};

// 🍷 Permanent Registry Erasure (Delete Profile)
// 🍷 UPDATED: Matches the password_hash column for authorized erasure
exports.deleteScholarProfile = async (req, res) => {
  const { password } = req.body;
  const userId = req.user.id;

  try {
    // 1. Verify credentials for erasure authorization
    const userResult = await db.query('SELECT password_hash FROM users WHERE id = $1', [userId]);
    const user = userResult.rows[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: "Institutional Erasure Failed: Incorrect credentials." });
    }

    // 2. Clear related records
    await db.query('DELETE FROM enrollments WHERE student_id = $1', [userId]);
    await db.query('DELETE FROM student_profiles WHERE student_id = $1', [userId]);
    
    // 3. Final erasure from the central registry
    await db.query('DELETE FROM users WHERE id = $1', [userId]);

    res.json({ message: "Scholar registry has been permanently decanted and erased." });
  } catch (err) {
    console.error("Erasure Error:", err.message);
    res.status(500).json({ message: "Error performing institutional erasure." });
  }
};