import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) throw { statusCode: 401, message: 'No token' };
    const token = auth.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) throw { statusCode: 401, message: 'User not found' };
    next();
  } catch (e) {
    next({ statusCode: 401, message: 'Not authorized' });
  }
};

export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) return next({ statusCode: 403, message: 'Forbidden' });
  next();
};
