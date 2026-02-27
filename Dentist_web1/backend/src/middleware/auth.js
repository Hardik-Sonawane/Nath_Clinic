const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'nath_dental_admin_secret_2024';

function authenticate(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) return res.status(401).json({ error: 'No token provided' });
    try {
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
}

function generateToken(user) {
    return jwt.sign(
        { id: user.id, mobile: user.mobile, name: user.name, role: user.role },
        JWT_SECRET,
        { expiresIn: '12h' }
    );
}

module.exports = { authenticate, generateToken };
