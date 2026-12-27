const User = require('../models/User');

const authController = {
  // GET /auth/register
  showRegister(req, res) {
    res.render('auth/register', {
      title: 'Register',
      error: null,
      formData: {},
    });
  },

  // POST /auth/register
  async register(req, res) {
    const { name, email, password, confirmPassword } = req.body;

    try {
      if (!name || !email || !password) {
        throw new Error('All fields are required');
      }
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }
      if (password !== confirmPassword) {
        throw new Error('Passwords do not match');
      }

      const user = await User.create({ name, email, password });

      // Auto-login after register
      req.session.userId = user.id;
      req.session.userName = user.name;

      res.redirect('/notes');
    } catch (err) {
      res.render('auth/register', {
        title: 'Register',
        error: err.message,
        formData: { name, email },
      });
    }
  },

  // GET /auth/login
  showLogin(req, res) {
    res.render('auth/login', {
      title: 'Login',
      error: null,
      formData: {},
    });
  },

  // POST /auth/login
  async login(req, res) {
    const { email, password } = req.body;

    try {
      if (!email || !password) {
        throw new Error('Email and password are required');
      }

      const user = User.findByEmail(email);
      if (!user) {
        throw new Error('Invalid email or password');
      }

      const match = await User.comparePassword(password, user.password);
      if (!match) {
        throw new Error('Invalid email or password');
      }

      req.session.userId = user.id;
      req.session.userName = user.name;

      const redirectTo = req.session.returnTo || '/notes';
      delete req.session.returnTo;

      res.redirect(redirectTo);
    } catch (err) {
      res.render('auth/login', {
        title: 'Login',
        error: err.message,
        formData: { email },
      });
    }
  },

  // POST /auth/logout
  logout(req, res) {
    req.session.destroy((err) => {
      if (err) console.error(err);
      res.redirect('/auth/login');
    });
  },
};

module.exports = authController;
