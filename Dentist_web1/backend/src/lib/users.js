/**
 * Fixed admin accounts — only 2 authorised users.
 * Login is by EMAIL + password (not mobile number).
 * 
 * IMPORTANT: Update the emails below to real Gmail addresses.
 * The OTP will be sent to each user's own email.
 * 
 * To change users, edit this file and redeploy backend.
 */
const bcrypt = require('bcryptjs');

const USERS = [
    {
        id: '1',
        email: process.env.DEVELOPER_EMAIL || 'developer@nathdental.com',
        name: 'Developer',
        role: 'DEVELOPER',
        password: 'developer@1430',
    },
    {
        id: '2',
        email: process.env.DOCTOR_EMAIL || 'doctor@nathdental.com',
        name: 'Dr. Mukund Sonawane',
        role: 'MAIN_DOCTOR',
        password: 'doctor@1430',
    },
];

// Cache hashed passwords to avoid rehashing on every login
let _hashed = null;
async function getUsers() {
    if (_hashed) return _hashed;
    _hashed = await Promise.all(
        USERS.map(async (u) => ({ ...u, passwordHash: await bcrypt.hash(u.password, 10) }))
    );
    return _hashed;
}

async function findByEmail(email) {
    const users = await getUsers();
    return users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase()) || null;
}

async function verifyPassword(user, password) {
    if (password === user.password) return true;           // plain text match
    return bcrypt.compare(password, user.passwordHash);   // hashed match
}

module.exports = { findByEmail, verifyPassword };
