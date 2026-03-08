const db = require('../config/db');

// --- 🍷 SCHOLAR / STUDENT LOGIC ---

// 🍷 Fetch Profile Details
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id; // From your protect middleware

    const profile = await db.query(
      `SELECT u.full_name, u.email, u.phone_number, u.registry_region,
              p.highest_qualification, p.subject_specialization, 
              p.teaching_experience, p.current_institution, p.academic_bio, p.profile_image
       FROM users u
       LEFT JOIN student_profiles p ON u.id = p.student_id
       WHERE u.id = $1`,
      [userId]
    );

    if (profile.rows.length === 0) {
      return res.status(404).json({ message: "Profile not found." });
    }

    res.json(profile.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error fetching profile." });
  }
};

// 🍷 Update Profile Details (Save Vintage Profile)
exports.updateProfile = async (req, res) => {
  const { 
    full_name, phone_number, registry_region, highest_qualification, 
    subject_specialization, teaching_experience, current_institution, academic_bio
  } = req.body;

  console.log("Portrait Received:", req.file);
  const profile_image = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const userId = req.user.id;

    await db.query(
      'UPDATE users SET full_name = $1, phone_number = $2, registry_region = $3 WHERE id = $4',
      [full_name, phone_number, registry_region, userId]
    );

    await db.query(
      `INSERT INTO student_profiles 
       (student_id, highest_qualification, subject_specialization, teaching_experience, current_institution, academic_bio, profile_image)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (student_id) 
       DO UPDATE SET 
         highest_qualification = EXCLUDED.highest_qualification,
         subject_specialization = EXCLUDED.subject_specialization,
         teaching_experience = EXCLUDED.teaching_experience,
         current_institution = EXCLUDED.current_institution,
         academic_bio = EXCLUDED.academic_bio,
         profile_image = COALESCE(EXCLUDED.profile_image, student_profiles.profile_image)`,
      [userId, highest_qualification, subject_specialization, teaching_experience, current_institution, academic_bio, profile_image]
    );

    console.log(`Dossier for ID ${userId} synchronized successfully with image: ${profile_image}`);
    res.json({ message: "Vintage Profile and Portrait saved successfully!" });
  } catch (err) {
    console.error("Registry update error:", err.message);
    res.status(500).json({ message: "Registry update failed." });
  }
};

// --- 🏛️ INSTITUTION / EMPLOYER LOGIC ---

// 🍷 Fetch Institutional Details for Raju's Profile Tab
exports.getEmployerProfile = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await db.query(
      `SELECT * FROM employer_profiles WHERE employer_id = $1`,
      [userId]
    );
    
    if (result.rows.length === 0) {
      // 🍷 Providing a clean template for the frontend to prevent "undefined" errors
      return res.json({
        institution_name: '',
        official_email: '',
        campus_phone: '',
        institutional_website: '',
        brief_about: '',
        email_alerts: true,
        applicant_updates: true,
        interview_reminders: true,
        monthly_reports: false,
        profile_completion_score: 0
      });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Employer Profile Error:", err.message);
    res.status(500).json({ message: "Error accessing the institutional settings." });
  }
};

// 🍷 Preserve Changes: Update Organization Merits & Branding
exports.updateEmployerProfile = async (req, res) => {
  const userId = req.user.id;
  const { 
    institution_name, official_email, campus_phone, institutional_website,
    brief_about, email_alerts, applicant_updates, interview_reminders, monthly_reports 
  } = req.body;

  // Portrait and Cover file processing via req.files
  const logo = req.files?.logo ? `/uploads/${req.files.logo[0].filename}` : null;
  const cover = req.files?.cover ? `/uploads/${req.files.cover[0].filename}` : null;

  try {
    // 🍷 CASTING STRINGS TO BOOLEANS: Required for Postman/Form-Data compatibility
    const castEmailAlerts = email_alerts === 'true' || email_alerts === true;
    const castAppUpdates = applicant_updates === 'true' || applicant_updates === true;
    const castIntReminders = interview_reminders === 'true' || interview_reminders === true;
    const castMonthlyReports = monthly_reports === 'true' || monthly_reports === true;

    // 🍷 Dynamic Presence Score Calculation
    const merits = [institution_name, official_email, campus_phone, institutional_website, brief_about];
    const scorePoints = merits.filter(m => m && m !== "null" && m !== "undefined" && String(m).trim() !== "").length;
    const presenceScore = Math.round((scorePoints / merits.length) * 100);

    const result = await db.query(
      `INSERT INTO employer_profiles 
        (employer_id, institution_name, official_email, campus_phone, institutional_website, 
         brief_about, email_alerts, applicant_updates, interview_reminders, monthly_reports, 
         profile_completion_score, institution_logo, campus_cover)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
       ON CONFLICT (employer_id) 
       DO UPDATE SET 
         institution_name = EXCLUDED.institution_name,
         official_email = EXCLUDED.official_email,
         campus_phone = EXCLUDED.campus_phone,
         institutional_website = EXCLUDED.institutional_website,
         brief_about = EXCLUDED.brief_about,
         email_alerts = EXCLUDED.email_alerts,
         applicant_updates = EXCLUDED.applicant_updates,
         interview_reminders = EXCLUDED.interview_reminders,
         monthly_reports = EXCLUDED.monthly_reports,
         profile_completion_score = EXCLUDED.profile_completion_score,
         institution_logo = COALESCE(EXCLUDED.institution_logo, employer_profiles.institution_logo),
         campus_cover = COALESCE(EXCLUDED.campus_cover, employer_profiles.campus_cover)
       RETURNING *`,
      [
        userId, institution_name, official_email, campus_phone, institutional_website, 
        brief_about, castEmailAlerts, castAppUpdates, castIntReminders, 
        castMonthlyReports, presenceScore, logo, cover
      ]
    );

    res.json({ message: "Institutional merits preserved successfully.", profile: result.rows[0] });
  } catch (err) {
    // 🏛️ Log specific SQL error to resolve the 500 code
    console.error("Preserve Changes Error:", err.message);
    res.status(500).json({ message: "Error archiving institutional refinements.", error: err.message });
  }
};