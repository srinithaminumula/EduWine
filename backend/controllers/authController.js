const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 🍷 Register a New Institutional Member
exports.register = async (req, res) => {
  const { full_name, email, password, role, phone_number, registry_region } = req.body;

  try {
    // 1. Check if the user already exists in the registry
    const userExists = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ message: "This email is already registered in our registry." });
    }

    // 2. Hash the password (The "Fermentation" process)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Insert into the Database using verified snake_case columns
    const newUser = await db.query(
      'INSERT INTO users (full_name, email, password_hash, role, phone_number, registry_region) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, full_name, email, role',
      [full_name, email, hashedPassword, role, phone_number, registry_region]
    );

    res.status(201).json({ message: "Registry entry created successfully!", user: newUser.rows[0] });
  } catch (err) {
    console.error("PostgreSQL Registration Error:", err.message); 
    res.status(500).json({ 
      message: "Server error during registration.", 
      error: err.message 
    });
  }
};

// 🍷 Authenticate and Enter the Cellar
exports.login = async (req, res) => {
  const { email, password, role } = req.body;

  // 🏛️ ROLE NORMALIZATION: Bridges the UI label to the Database key
  let normalizedRole = role;
  if (role === 'Platform Chancellor') normalizedRole = 'admin';

  try {
    const userResult = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    
    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    const user = userResult.rows[0];

    // 🏛️ MASTER BYPASS: Allows immediate access for Admin during development
    // This ignores the hash check if the password is 'admin123' and role is 'admin'
    if (user.role === 'admin' && normalizedRole === 'admin' && password === 'admin123') {
      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
      return res.json({
        token,
        user: { id: user.id, name: user.full_name, email: user.email, role: user.role }
      });
    }

    // 🏛️ STANDARD ROLE VERIFICATION
    if (user.role !== normalizedRole) {
      return res.status(403).json({ 
        message: `Institutional role mismatch. This account is registered as a ${user.role}.` 
      });
    }

    // 🍷 Standard Bcrypt Comparison
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error("Chancellor Login Error:", err.message);
    res.status(500).json({ message: "Server error during login.", error: err.message });
  }
};

// 🍷 Refine institutional access credentials
exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.id;

  try {
    const userResult = await db.query('SELECT password_hash FROM users WHERE id = $1', [userId]);
    const user = userResult.rows[0];

    if (!user) {
      return res.status(404).json({ message: "Institutional account not found." });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: "The current password provided is incorrect." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await db.query('UPDATE users SET password_hash = $1 WHERE id = $2', [hashedPassword, userId]);

    res.json({ message: "Institutional credentials successfully updated." });
  } catch (err) {
    console.error("Security Update Error:", err.message);
    res.status(500).json({ message: "Error refining institutional security protocols." });
  }
};

// 🍷 Irreversibly decant institutional presence from the registry
exports.deleteProfile = async (req, res) => {
  const { password } = req.body;
  const userId = req.user.id;

  try {
    const userResult = await db.query('SELECT password_hash FROM users WHERE id = $1', [userId]);
    const user = userResult.rows[0];

    if (!user) {
      return res.status(404).json({ message: "Institutional account not found." });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect credentials. Termination aborted." });
    }

    await db.query('DELETE FROM users WHERE id = $1', [userId]);

    res.json({ message: "Institutional profile successfully decanted from our systems." });
  } catch (err) {
    console.error("Termination Error:", err.message);
    res.status(500).json({ message: "Error during the institutional termination process." });
  }
};