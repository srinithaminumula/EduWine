const db = require('../config/db');

// 🍷 Fetching institutional metrics for the Platform Chancellor
exports.getDashboardStats = async (req, res) => {
  try {
    // 🏛️ Primary Registry Metrics (Top Cards)
    const usersCount = await db.query('SELECT COUNT(*) FROM users');
    const jobsCount = await db.query('SELECT COUNT(*) FROM jobs');
    const employersCount = await db.query("SELECT COUNT(*) FROM users WHERE role = 'employer'");
    
    // 🍷 Fetching role-specific counts
    const candidatesCount = await db.query("SELECT COUNT(*) FROM users WHERE role = 'student'");
    const teachersCount = await db.query("SELECT COUNT(*) FROM users WHERE role = 'teacher'");

    // 🏛️ Recent Registry Updates (Feed Section)
    const recentUpdates = await db.query(`
      SELECT full_name as user, role as action, created_at as time 
      FROM users 
      ORDER BY created_at DESC 
      LIMIT 4
    `);

    res.json({
      totalUsers: parseInt(usersCount.rows[0].count),
      totalJobs: parseInt(jobsCount.rows[0].count),
      employers: parseInt(employersCount.rows[0].count),
      activeToday: 892, 

      scholarStats: {
        totalCandidates: parseInt(candidatesCount.rows[0].count),
        totalHRUsers: parseInt(employersCount.rows[0].count),
        totalEmployees: parseInt(teachersCount.rows[0].count),
        applicationsToday: 0 
      },

      recentUpdates: recentUpdates.rows
    });
  } catch (err) {
    console.error("Chancellor Dashboard Error:", err.message);
    res.status(500).json({ message: "Error decanting dashboard metrics.", error: err.message });
  }
};

// 🏛️ Fetching the full Scholar Registry
exports.getAllUsers = async (req, res) => {
  try {
    const result = await db.query('SELECT id, full_name, email, role, phone_number, created_at FROM users ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user registry.", error: err.message });
  }
};

// 🏛️ NEW: Update User Status or Role
// 🍷 Required for Governance actions in UsersManagement.jsx
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { role, full_name } = req.body;
  try {
    await db.query(
      'UPDATE users SET role = $1, full_name = $2 WHERE id = $3',
      [role, full_name, id]
    );
    res.json({ message: "Institutional profile refined successfully." });
  } catch (err) {
    res.status(500).json({ message: "Error updating registry entry.", error: err.message });
  }
};

// 🏛️ NEW: Irreversibly delete an institutional profile
// 🍷 Required for the "Termination" action in UsersManagement.jsx
exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM users WHERE id = $1', [id]);
    res.json({ message: "Profile irreversibly decanted from the registry." });
  } catch (err) {
    res.status(500).json({ message: "Error during termination process.", error: err.message });
  }
};

// 🏛️ Fetching the full Job Cellar
exports.getAllJobs = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM jobs ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching jobs registry.", error: err.message });
  }
};

// 🏛️ Fetching only the Employer Registry
exports.getAllEmployers = async (req, res) => {
  try {
    const result = await db.query("SELECT id, full_name, email, phone_number FROM users WHERE role = 'employer' ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching employer registry.", error: err.message });
  }
};

// 🏛️ Scholar Activity Log logic
exports.getRecentActivity = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT full_name as user, role as action, created_at as time, 'registration' as type 
      FROM users 
      ORDER BY created_at DESC 
      LIMIT 10
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching activity log." });
  }
};