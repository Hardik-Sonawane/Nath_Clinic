const express = require('express');
const { v4: uuidv4 } = require('uuid');
const GalleryStat = require('../models/GalleryStat');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/stats — public
router.get('/', async (req, res) => {
    try {
        const items = await GalleryStat.find().sort({ order: 1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// POST /api/stats — admin only
router.post('/', authenticate, async (req, res) => {
    try {
        const { icon, value, label, desc } = req.body;
        if (!value || !label) return res.status(400).json({ error: 'value and label are required' });
        const count = await GalleryStat.countDocuments();
        const item = await GalleryStat.create({ id: uuidv4(), icon: icon || '⭐', value, label, desc: desc || '', order: count });
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create stat' });
    }
});

// PATCH /api/stats/:id — admin only
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const item = await GalleryStat.findOneAndUpdate(
            { id: req.params.id },
            { ...req.body },
            { new: true }
        );
        if (!item) return res.status(404).json({ error: 'Stat not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update stat' });
    }
});

// DELETE /api/stats/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const result = await GalleryStat.deleteOne({ id: req.params.id });
        if (result.deletedCount === 0) return res.status(404).json({ error: 'Stat not found' });
        // Re-order remaining
        const remaining = await GalleryStat.find().sort({ order: 1 });
        await Promise.all(remaining.map((s, i) => GalleryStat.findOneAndUpdate({ id: s.id }, { order: i })));
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete stat' });
    }
});

module.exports = router;
