const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const passwordValidator = require('../validators/passwordValidator');

// Sign up - Create new user
const signup = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate password strength (PHASE 1)
    const passwordCheck = passwordValidator(password);
    if (!passwordCheck.isValid) {
      return res.status(400).json({ 
        message: 'Password does not meet requirements',
        errors: passwordCheck.errors 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password with bcryptjs
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      email,
      password: hashedPassword
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully', userId: newUser._id });

  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
};

// Login - Verify credentials and generate token
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Compare passwords using bcryptjs
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Create JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'your_jwt_secret_key',
      { expiresIn: '7d' }
    );
    res.json({ 
      message: 'Login successful', 
      token,
      userId: user._id,
      email: user.email
    });

  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
};

module.exports = { signup, login };
