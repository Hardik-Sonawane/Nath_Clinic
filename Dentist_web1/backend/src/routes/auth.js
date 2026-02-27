/**
 * Auth routes — 2-step email OTP login:
 *
 * Step 1  POST /api/auth/request-otp   { email, password }
 *         → verifies password, sends OTP to admin's email, returns { ok: true }
 *
 * Step 2  POST /api/auth/verify-otp    { email, otp }
 *         → verifies OTP, returns { token, user }
 *
 * Other:
 *   GET /api/auth/me  (requires Bearer token)
 */
const express = require('express');
const { findByEmail, verifyPassword } = require('../lib/users');
const { createAndSendOtp, verifyOtp } = require('../lib/otp');
const { generateToken, authenticate } = require('../middleware/auth');

const router = express.Router();

// ── Step 1: Verify password → send OTP to email ──────────────────────────────
router.post('/request-otp', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password)
            return res.status(400).json({ error: 'Email and password are required.' });

        const user = await findByEmail(email);
        if (!user)
            return res.status(401).json({ error: 'Invalid email or password.' });

        const valid = await verifyPassword(user, password);
        if (!valid)
            return res.status(401).json({ error: 'Invalid email or password.' });

        // Password correct → send OTP
        const result = await createAndSendOtp(email);
        if (!result.success)
            return res.status(500).json({ error: result.error || 'Failed to send OTP. Try again.' });

        const response = {
            ok: true,
            message: `OTP sent to ${email}`,
            maskedEmail: maskEmail(email),
        };
        if (result.devMode) {
            response.devMode = true;
            response.message = 'DEV MODE: OTP printed in backend console (no email credentials set).';
        }

        return res.json(response);

    } catch (err) {
        console.error('request-otp error:', err);
        return res.status(500).json({ error: 'Server error. Please try again.' });
    }
});

// ── Step 2: Verify OTP → issue JWT ───────────────────────────────────────────
router.post('/verify-otp', async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp)
            return res.status(400).json({ error: 'Email and OTP are required.' });

        const user = await findByEmail(email);
        if (!user)
            return res.status(401).json({ error: 'Invalid email.' });

        const valid = verifyOtp(email, otp);
        if (!valid)
            return res.status(401).json({ error: 'Invalid or expired OTP. Please try again.' });

        const token = generateToken(user);
        return res.json({
            token,
            user: { id: user.id, email: user.email, name: user.name, role: user.role }
        });

    } catch (err) {
        console.error('verify-otp error:', err);
        return res.status(500).json({ error: 'Server error. Please try again.' });
    }
});

// ── GET /api/auth/me ─────────────────────────────────────────────────────────
router.get('/me', authenticate, (req, res) => {
    res.json({ user: req.user });
});

// Old /login disabled
router.post('/login', (_req, res) => {
    res.status(410).json({ error: 'Direct login is disabled. Use /api/auth/request-otp then /api/auth/verify-otp.' });
});

/** Mask email for display: son***@gmail.com */
function maskEmail(email) {
    const [local, domain] = email.split('@');
    return local.slice(0, 3) + '***@' + domain;
}

module.exports = router;
