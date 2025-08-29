
import admin from '../utils/firebase.js';

export async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = {
      id: decodedToken.uid,
      email: decodedToken.email,
      role: decodedToken.role || (decodedToken.claims && decodedToken.claims.role) || 'user'
    };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired Firebase token', error: err.message });
  }
}


