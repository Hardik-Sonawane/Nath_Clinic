/**
 * MongoDB Atlas connection helper
 * Connects once at startup; all routes share this connection.
 */
require('dotenv').config();
const mongoose = require('mongoose');

let isConnected = false;

async function connectDB() {
    if (isConnected) return;

    const uri = process.env.MONGODB_URI;
    if (!uri) {
        console.error('❌  MONGODB_URI is not set in .env — please add it and restart.');
        process.exit(1);
    }

    try {
        await mongoose.connect(uri, {
            dbName: 'nath-dental-care',
        });
        isConnected = true;
        console.log('✅  Connected to MongoDB Atlas');
    } catch (err) {
        console.error('❌  MongoDB connection failed:', err.message);
        process.exit(1);
    }
}

module.exports = { connectDB };
