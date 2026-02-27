/**
 * Nath Dental Care — Backend API Server
 * Port: 5001
 * 
 * Serves as the SINGLE SOURCE OF TRUTH for both:
 *   - Admin Panel (http://localhost:5174)
 *   - Frontend Website (http://localhost:3000)
 * 
 * Data is persisted in MongoDB Atlas (cloud database)
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDB } = require('./lib/db');
const { seedAll } = require('./lib/seed');

const app = express();
const PORT = process.env.PORT || 5001;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({
    origin: [
        'http://localhost:3000',   // Next.js frontend
        'http://localhost:5173',   // Vite admin panel (default port)
        'http://localhost:5174',   // Vite admin panel (alternate port)
        'http://localhost:5175',   // Vite fallback
        process.env.FRONTEND_URL,  // Production frontend URL
        process.env.ADMIN_URL,     // Production admin URL
    ].filter(Boolean),
    credentials: true
}));
app.use(express.json({ limit: '50mb' }));  // 50MB to handle base64 image uploads
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve uploaded images (if we move to disk storage later)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/stats', require('./routes/stats'));
app.use('/api/results', require('./routes/results'));
app.use('/api/offers', require('./routes/offers'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/faq', require('./routes/faq'));
app.use('/api/services', require('./routes/services'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/doctors', require('./routes/doctors'));
app.use('/api/booking-config', require('./routes/bookingConfig'));
app.use('/api/testimonials', require('./routes/testimonials'));

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Nath Dental Care API is running 🦷', port: PORT });
});

// ── 404 handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

// ── Error handler ─────────────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
    console.error('Server Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// ── Start: Connect to MongoDB first, then seed, then start server ─────────────
async function start() {
    await connectDB();
    await seedAll();

    app.listen(PORT, () => {
        console.log('');
        console.log('🦷 Nath Dental Care Backend');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`🚀 Server running at  http://localhost:${PORT}`);
        console.log(`📋 Health check:      http://localhost:${PORT}/api/health`);
        console.log(`💾 Database:          MongoDB Atlas`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('');
    });
}

start();
