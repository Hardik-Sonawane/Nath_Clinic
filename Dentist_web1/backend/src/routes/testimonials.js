const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Testimonial = require('../models/Testimonial');
const { authenticate: requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/testimonials — public (all approved ones)
router.get('/', async (req, res) => {
    try {
        const items = await Testimonial.find({ approved: { $ne: false } });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch testimonials' });
    }
});

// GET /api/testimonials/all — admin only (including unapproved)
router.get('/all', requireAuth, async (req, res) => {
    try {
        const items = await Testimonial.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch testimonials' });
    }
});

// POST /api/testimonials — admin adds a testimonial
router.post('/', requireAuth, async (req, res) => {
    try {
        const { name, role, initials, rating, text, approved } = req.body;
        if (!name || !text) return res.status(400).json({ error: 'name and text are required' });
        const now = new Date().toISOString();
        const item = await Testimonial.create({
            id: uuidv4(),
            name: name.trim(),
            role: (role ?? '').trim(),
            initials: (initials ?? name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)),
            rating: Math.min(5, Math.max(1, Number(rating) || 5)),
            text: text.trim(),
            approved: approved !== false,
            createdAtISO: now,
            updatedAtISO: now
        });
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create testimonial' });
    }
});

// PATCH /api/testimonials/:id — admin edits / approves / rejects
router.patch('/:id', requireAuth, async (req, res) => {
    try {
        const item = await Testimonial.findOneAndUpdate(
            { id: req.params.id },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true }
        );
        if (!item) return res.status(404).json({ error: 'Not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update testimonial' });
    }
});

// DELETE /api/testimonials/:id
router.delete('/:id', requireAuth, async (req, res) => {
    try {
        await Testimonial.deleteOne({ id: req.params.id });
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete testimonial' });
    }
});

module.exports = router;
