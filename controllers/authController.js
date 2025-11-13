const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * Registers a new user with validation and domain restrictions.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Debug: Log incoming data
    console.log('Register attempt - Email:', email, 'Role:', role);

    // Input validation
    if (!name || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Name must be at least 2 characters',
      });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Valid email is required',
      });
    }
    if (!password || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters',
      });
    }
    if (role && !['client', 'freelancer', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role',
      });
    }

    // FIXED: Domain restriction (extract domain from email and match exactly)
    const emailDomain = email.toLowerCase().split('@')[1]; // e.g., "gmail.com" from "user@gmail.com"
    console.log('Extracted email domain:', emailDomain); // Debug

    const allowedDomains =
      process.env.ALLOWED_EMAIL_DOMAINS?.split(',').map((d) =>
        d.trim().toLowerCase(),
      ) || [];
    console.log('Allowed domains (cleaned):', allowedDomains); // Debug: Cleaned array

    if (process.env.NODE_ENV === 'development') {
      console.log('Development mode: Skipping domain check');
    } else if (!allowedDomains.includes(emailDomain)) {
      console.log(
        'Domain mismatch - Got:',
        emailDomain,
        'Expected one of:',
        allowedDomains,
      ); // Debug
      return res.status(400).json({
        success: false,
        message: 'Email domain not allowed',
      });
    } else {
      console.log('Domain check passed for:', emailDomain);
    }

    // Check for existing user
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email',
      });
    }

    // Create user (password hashing assumed in User schema pre-save hook)
    const user = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password, // Will be hashed in schema
      role: role || 'client', // Default to client
    });
    await user.save();

    // Generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
    );

    console.log('User registered successfully:', user.email); // Success log

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message,
    });
  }
};

/**
 * Logs in a user and returns a JWT token.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Input validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Valid email is required',
      });
    }
    if (!password || password.length < 1) {
      return res.status(400).json({
        success: false,
        message: 'Password is required',
      });
    }

    // Find and authenticate user
    const user = await User.findOne({ email: email.toLowerCase() }).select(
      '+password',
    ); // Include password for comparison
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
    );

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message,
    });
  }
};

/**
 * Gets the current user's profile (for authenticated routes).
 * @param {Object} req - Express request object (with req.user from auth middleware)
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const getMe = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    const user = await User.findById(req.user.id).select('-password'); // Exclude password
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'User profile fetched successfully',
      data: { user },
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching profile',
      error: error.message,
    });
  }
};

module.exports = { register, login, getMe };
