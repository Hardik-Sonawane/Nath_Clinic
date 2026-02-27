const express = require('express');
const { findByMobile, verifyPassword } = require('../lib/users');
const { generateToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { mobile, password } = req.body;
        if (!mobile || !password) return res.status(400).json({ error: 'Mobile and password are required' });

        const user = await findByMobile(mobile);
        if (!user) return res.status(401).json({ error: 'Invalid mobile number or password' });

        const valid = await verifyPassword(user, password);
        if (!valid) return res.status(401).json({ error: 'Invalid mobile number or password' });

        const token = generateToken(user);
        res.json({
            token,
            user: { id: user.id, mobile: user.mobile, name: user.name, role: user.role }
        });
    } catch (err) {
        res.status(500).json({ error: 'Login failed' });
    }
});

// GET /api/auth/me  (verify token & get current user)
router.get('/me', require('../middleware/auth').authenticate, (req, res) => {
    res.json({ user: req.user });
});

module.exports = router;
