const jwt = require('jwt-simple');
const User = require('../models/User');
const Agent = require('../models/Agent');
const { validateUser } = require('../utils/validators');
const logger = require('../utils/logger');

const SECRET_KEY = process.env.JWT_SECRET || 'your_jwt_secret_key_here';

class AuthController {
  async register(req, res) {
    try {
      const { error, value } = validateUser(req.body);

      if (error) {
        return res.status(400).json({ message: error.message });
      }

      const existingUser = await User.findByEmail(value.email);

      if (existingUser) {
        return res.status(409).json({ message: 'Email already registered' });
      }

      const newUser = await User.create(value);

      if (value.role === 'agent') {
        await Agent.create({
          userId: newUser.id,
          zoneId: req.body.zoneId || null,
          latitude: req.body.latitude || null,
          longitude: req.body.longitude || null,
        });
      }

      logger.info('User registered', { userId: newUser.id, email: newUser.email });

      res.status(201).json({
        message: 'User registered successfully',
        user: newUser,
      });
    } catch (error) {
      logger.error('Registration error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password required' });
      }

      const user = await User.findByEmail(email);

      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const passwordMatch = await User.verifyPassword(password, user.password_hash);

      if (!passwordMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.encode(
        {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        SECRET_KEY
      );

      logger.info('User login', { userId: user.id, email: user.email });

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      logger.error('Login error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getProfile(req, res) {
    try {
      const user = await User.findById(req.user.id);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      logger.error('Get profile error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new AuthController();
