const express = require('express');
const Contact = require('../models/Contact');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/contact — public
router.get('/', async (req, res) => {
    try {
        const contact = await Contact.findOne({ configKey: 'main' });
        res.json(contact || {});
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch contact' });
    }
});

// PATCH /api/contact — admin only
router.patch('/', authenticate, async (req, res) => {
    try {
        const contact = await Contact.findOneAndUpdate(
            { configKey: 'main' },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true, upsert: true }
        );
        res.json(contact);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update contact' });
    }
});

module.exports = router;
