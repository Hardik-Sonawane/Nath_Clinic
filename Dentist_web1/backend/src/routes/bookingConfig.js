const express = require('express');
const BookingConfig = require('../models/BookingConfig');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/booking-config — public (frontend uses this to populate the booking form)
router.get('/', async (req, res) => {
    try {
        const config = await BookingConfig.findOne({ configKey: 'main' });
        res.json(config || {});
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch booking config' });
    }
});

// PATCH /api/booking-config — admin only
router.patch('/', authenticate, async (req, res) => {
    try {
        const config = await BookingConfig.findOneAndUpdate(
            { configKey: 'main' },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true, upsert: true }
        );
        res.json(config);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update booking config' });
    }
});

module.exports = router;
