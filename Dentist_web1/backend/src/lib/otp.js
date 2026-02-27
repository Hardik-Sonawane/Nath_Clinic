/**
 * OTP Service — sends 6-digit OTPs via Gmail (FREE using Nodemailer).
 *
 * Setup (one-time, takes 3 minutes):
 *   1. Use your Gmail account (e.g. sonawanehardik080@gmail.com)
 *   2. Enable 2-Step Verification on Gmail:
 *      https://myaccount.google.com/security → 2-Step Verification → turn ON
 *   3. Create an App Password:
 *      https://myaccount.google.com/apppasswords
 *      → App name: "Nath Dental Admin" → Generate → copy the 16-char password
 *   4. Add to backend/.env (and Render environment variables):
 *        GMAIL_USER=sonawanehardik080@gmail.com
 *        GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx   (the 16-char app password)
 *
 * OTPs are 6 digits, valid for 5 minutes, max 5 wrong attempts.
 */
const nodemailer = require('nodemailer');

// ── In-memory OTP store ────────────────────────────────────────────────────
// { email: { otp, expiresAt, attempts } }
const OTP_STORE = new Map();
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes

function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function storeOtp(email, otp) {
    OTP_STORE.set(email.toLowerCase(), {
        otp,
        expiresAt: Date.now() + OTP_TTL_MS,
        attempts: 0,
    });
}

/** Build Nodemailer transporter using Gmail SMTP (explicit settings — more reliable) */
function createTransporter() {
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    if (!user || !pass || pass === 'your_16_char_app_password') return null;
    return nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,         // STARTTLS on port 587 (works even if 465 is blocked)
        requireTLS: true,
        auth: { user, pass },
        tls: { rejectUnauthorized: false },
    });
}

/**
 * Send OTP to an email. Returns { success, devMode? }
 */
async function sendOtpEmail(email, otp) {
    const transporter = createTransporter();

    // ── Dev mode: no Gmail credentials set → just log to console ─────────
    if (!transporter) {
        console.log('\n╔══════════════════════════════════╗');
        console.log(`║  🔑 OTP DEV MODE                 ║`);
        console.log(`║  Email : ${email.padEnd(22)} ║`);
        console.log(`║  OTP   : ${otp}                   ║`);
        console.log('╚══════════════════════════════════╝\n');
        return { success: true, devMode: true };
    }

    // ── Production: send real email ───────────────────────────────────────
    try {
        await transporter.sendMail({
            from: `"Nath Dental Care Admin" <${process.env.GMAIL_USER}>`,
            to: email,
            subject: '🦷 Your Admin Login OTP — Nath Dental Care',
            html: `
                <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:30px;background:#f4f8fc;border-radius:12px">
                    <div style="text-align:center;margin-bottom:20px">
                        <span style="font-size:40px">🦷</span>
                        <h2 style="color:#0077B6;margin:8px 0 4px">Nath Dental Care</h2>
                        <p style="color:#666;margin:0;font-size:13px">Admin Portal Login</p>
                    </div>
                    <div style="background:#fff;border-radius:10px;padding:24px;text-align:center;box-shadow:0 2px 12px rgba(0,119,182,0.08)">
                        <p style="color:#333;margin:0 0 16px;font-size:15px">Your one-time login code is:</p>
                        <div style="letter-spacing:10px;font-size:38px;font-weight:900;color:#0077B6;padding:16px 0">
                            ${otp}
                        </div>
                        <p style="color:#888;font-size:12px;margin:16px 0 0">
                            Valid for <strong>5 minutes</strong>. Do not share this code with anyone.
                        </p>
                    </div>
                    <p style="color:#aaa;font-size:11px;text-align:center;margin-top:16px">
                        If you did not request this, please ignore this email.
                    </p>
                </div>
            `,
        });
        return { success: true };
    } catch (err) {
        console.error('\n❌ Gmail SMTP Error:');
        console.error('  Code   :', err.code);
        console.error('  Message:', err.message);
        console.error('  GMAIL_USER:', process.env.GMAIL_USER);
        console.error('  GMAIL_APP_PASSWORD length:', (process.env.GMAIL_APP_PASSWORD || '').length);
        console.error('─────────────────────────────────────────\n');
        return { success: false, error: 'Failed to send OTP email. Check Gmail credentials in .env' };
    }
}

/**
 * Generate + store + send OTP to email.
 */
async function createAndSendOtp(email) {
    const otp = generateOtp();
    storeOtp(email, otp);
    return sendOtpEmail(email, otp);
}

/**
 * Verify OTP. Returns true if correct and not expired.
 * Deletes OTP after successful use (single-use).
 */
function verifyOtp(email, submittedOtp) {
    const key = email.toLowerCase();
    const record = OTP_STORE.get(key);
    if (!record) return false;

    if (Date.now() > record.expiresAt) {
        OTP_STORE.delete(key);
        return false;
    }

    record.attempts = (record.attempts || 0) + 1;
    if (record.attempts > 5) {
        OTP_STORE.delete(key);
        return false;
    }

    if (record.otp === submittedOtp.trim()) {
        OTP_STORE.delete(key);
        return true;
    }

    return false;
}

module.exports = { createAndSendOtp, verifyOtp };
