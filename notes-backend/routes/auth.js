const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { loginLimiter, signupLimiter } = require('../middleware/rateLimiter');
const { 
  signupValidation, 
  loginValidation, 
  handleValidationErrors 
} = require('../middleware/validators');

// Authentication routes with validation and rate limiting

// Signup route - Phase 1, 2, 3 protection
router.post(
  '/signup',
  signupLimiter,                // PHASE 2: Rate limiting
  signupValidation,             // PHASE 3: Input validation
  handleValidationErrors,       // PHASE 3: Handle validation errors
  authController.signup         // PHASE 1: Password strength check
);

// Login route - Phase 2, 3 protection
router.post(
  '/login',
  loginLimiter,                 // PHASE 2: Rate limiting
  loginValidation,              // PHASE 3: Input validation
  handleValidationErrors,       // PHASE 3: Handle validation errors
  authController.login
);

module.exports = router;
