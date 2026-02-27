const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Faq = require('../models/Faq');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/faq — public
router.get('/', async (req, res) => {
    try {
        const items = await Faq.find().sort({ order: 1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch FAQs' });
    }
});

// POST /api/faq — admin only
router.post('/', authenticate, async (req, res) => {
    try {
        const { question, answer } = req.body;
        if (!question || !answer) return res.status(400).json({ error: 'question and answer are required' });
        const count = await Faq.countDocuments();
        const now = new Date().toISOString();
        const item = await Faq.create({ id: uuidv4(), question, answer, order: count, createdAtISO: now, updatedAtISO: now });
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create FAQ' });
    }
});

// PATCH /api/faq/:id — admin only
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const item = await Faq.findOneAndUpdate(
            { id: req.params.id },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true }
        );
        if (!item) return res.status(404).json({ error: 'FAQ not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update FAQ' });
    }
});

// DELETE /api/faq/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const result = await Faq.deleteOne({ id: req.params.id });
        if (result.deletedCount === 0) return res.status(404).json({ error: 'FAQ not found' });
        // Re-order remaining
        const remaining = await Faq.find().sort({ order: 1 });
        await Promise.all(remaining.map((f, i) => Faq.findOneAndUpdate({ id: f.id }, { order: i })));
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete FAQ' });
    }
});

module.exports = router;
