const db = require('../config/db');

// 🍷 Fetch Current Teacher Merits
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await db.query(
      `SELECT full_name, email, phone_number, highest_qualification, 
              subject_specialization, teaching_experience, current_institution, 
              online_interest, profile_portrait 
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

// 🍷 Refine Vintage Profile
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
      [
        full_name, 
        phone_number, 
        highest_qualification, 
        subject_specialization, 
        teaching_experience, 
        current_institution, 
        online_interest, 
        userId
      ]
    );

    res.json({ message: "Vintage profile successfully refined." });
  } catch (err) {
    console.error("Profile Update Error:", err.message);
    res.status(500).json({ message: "Error refining academic merits." });
  }
};