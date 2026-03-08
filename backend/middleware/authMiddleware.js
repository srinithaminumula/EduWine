const jwt = require('jsonwebtoken');

// 🍷 Protect: Ensures the user is logged in with a valid token
exports.protect = (req, res, next) => {
  let token;

  // 1. Check if the token exists in the headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized to enter the cellar." });
  }

  try {
    // 2. Verify the token using your JWT_SECRET
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Attach the user info to the request object
    req.user = decoded; 
    next();
  } catch (err) {
    res.status(401).json({ message: "Token is invalid or has expired." });
  }
};

/**
 * 🍷 Authorize: Restricts access to specific institutional roles
 * This fix resolves the 'authorize is not a function' error in employerRoutes.js
 */
exports.authorize = (...roles) => {
  return (req, res, next) => {
    // Check if the user's role (decoded from JWT) is allowed for this route
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `Role ${req.user.role} is not authorized to access this registry.` 
      });
    }
    next();
  };
};