const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Offer = require('../models/Offer');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/offers — public (active only unless ?all=true)
router.get('/', async (req, res) => {
    try {
        const filter = req.query.all !== 'true' ? { active: true } : {};
        const items = await Offer.find(filter).sort({ createdAtISO: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch offers' });
    }
});

// POST /api/offers — admin only
router.post('/', authenticate, async (req, res) => {
    try {
        const { badge, title, desc, active } = req.body;
        if (!title) return res.status(400).json({ error: 'title is required' });
        const now = new Date().toISOString();
        const item = await Offer.create({ id: uuidv4(), badge: badge || '', title, desc: desc || '', active: active !== false, createdAtISO: now, updatedAtISO: now });
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create offer' });
    }
});

// PATCH /api/offers/:id — admin only
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const item = await Offer.findOneAndUpdate(
            { id: req.params.id },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true }
        );
        if (!item) return res.status(404).json({ error: 'Offer not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update offer' });
    }
});

// DELETE /api/offers/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const result = await Offer.deleteOne({ id: req.params.id });
        if (result.deletedCount === 0) return res.status(404).json({ error: 'Offer not found' });
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete offer' });
    }
});

module.exports = router;
