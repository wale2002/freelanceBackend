// const jwt = require('jsonwebtoken');

// const protect = (req, res, next) => {
//   const token = req.header('Authorization')?.replace('Bearer ', '');
//   if (!token) return res.status(401).json({ msg: 'No token' });
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch (err) {
//     res.status(401).json({ msg: 'Invalid token' });
//   }
// };

// const roleCheck = (roles) => (req, res, next) => {
//   if (!roles.includes(req.user.role)) return res.status(403).json({ msg: 'Access denied' });
//   next();
// };

// module.exports = { protect, roleCheck };

const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Import User model to fetch full user if needed

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1]; // Corrected: Use req.headers.authorization (lowercase)
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // FIXED: Fetch full user from DB for fresh role/data (avoids stale JWT issues)
      // Assumes payload has 'id' (update login/signup accordingly)
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ msg: 'User not found' });
      }

      next();
    } catch (err) {
      console.error('Token Error:', err.message); // Add logging
      res.status(401).json({ msg: 'Invalid token' });
    }
  } else {
    res.status(401).json({ msg: 'No token, authorization denied' });
  }
};

const roleCheck = (roles) => (req, res, next) => {
  // FIXED: Check if req.user exists and has role
  if (!req.user || !req.user.role || !roles.includes(req.user.role)) {
    console.log('Role Check Fail:', {
      userRole: req.user?.role,
      required: roles,
    }); // Add logging
    return res.status(403).json({
      msg: `Access denied: Requires one of [${roles.join(', ')}] role`,
    });
  }
  next();
};

module.exports = { protect, roleCheck };
