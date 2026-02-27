/**
 * Fixed admin accounts (5 total as specified by the user).
 * Passwords are bcrypt-hashed at startup.
 * In production, move passwords to .env or a real database.
 */
const bcrypt = require('bcryptjs');

const USERS = [
    { id: '1', mobile: '8208465312', name: 'Developer', role: 'DEVELOPER', password: 'admin@1430' },
    { id: '2', mobile: '9000000001', name: 'Dr. Nath (Main)', role: 'MAIN_DOCTOR', password: 'doctor@1430' },
    { id: '3', mobile: '9000000002', name: 'Dr. Nath (Second)', role: 'SECOND_DOCTOR', password: 'doctor2@1430' },
    { id: '4', mobile: '9000000003', name: 'Receptionist', role: 'RECEPTIONIST', password: 'recep@1430' },
    { id: '5', mobile: '9000000004', name: 'Extra Staff', role: 'EXTRA', password: 'extra@1430' },
];

// Cache hashed passwords so we don't rehash on every login
let _hashed = null;
async function getUsers() {
    if (_hashed) return _hashed;
    _hashed = await Promise.all(
        USERS.map(async (u) => ({ ...u, passwordHash: await bcrypt.hash(u.password, 10) }))
    );
    return _hashed;
}

async function findByMobile(mobile) {
    const users = await getUsers();
    return users.find((u) => u.mobile === mobile) || null;
}

async function verifyPassword(user, password) {
    // For simplicity, also allow plain text match (since passwords are known)
    if (password === user.password) return true;
    return bcrypt.compare(password, user.passwordHash);
}

module.exports = { findByMobile, verifyPassword };
