import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import config from '../../config/config.js';

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    const user = await User.findOne({ email });
    if (!user || !user.authenticate(password)) {
      return res.status(401).json({ error: 'Email and password do not match.' });
    }
    const token = jwt.sign({ _id: user._id, role: user.role }, config.jwtSecret, { expiresIn: '1d' });
    res.cookie('t', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
    return res.json({ token, user: publicUser(user) });
  } catch (err) {
    return res.status(401).json({ error: 'Could not sign in' });
  }
};

const signout = (req, res) => {
  res.clearCookie('t');
  return res.status(200).json({ message: 'signed out' });
};

// protects a route: needs a valid token (Authorization: Bearer <token> OR the cookie set at sign in)
const requireSignin = (req, res, next) => {
  let token = req.cookies && req.cookies.t;
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) token = header.slice(7);
  if (!token) return res.status(401).json({ error: 'User is not signed in.' });
  try {
    req.auth = jwt.verify(token, config.jwtSecret);
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
};

// admin only: the role is re-read from the database so a demoted admin loses access immediately
const requireAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.auth && req.auth._id);
    if (user && user.role === 'admin') return next();
    return res.status(403).json({ error: 'Admin access required.' });
  } catch (err) {
    return res.status(403).json({ error: 'Admin access required.' });
  }
};

// a user can only change/delete their own account
const hasAuthorization = (req, res, next) => {
  if (req.auth && req.auth._id === req.params.id) return next();
  return res.status(403).json({ error: 'User is not authorized.' });
};

export { signin, signout, requireSignin, requireAdmin, hasAuthorization };
