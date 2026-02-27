const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Result = require('../models/Result');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/results — public
router.get('/', async (req, res) => {
    try {
        const items = await Result.find().sort({ createdAtISO: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch results' });
    }
});

// POST /api/results — admin only
router.post('/', authenticate, async (req, res) => {
    try {
        const { title, desc, beforeImageUrl, afterImageUrl } = req.body;
        if (!title) return res.status(400).json({ error: 'title is required' });
        const now = new Date().toISOString();
        const item = await Result.create({ id: uuidv4(), title, desc: desc || '', beforeImageUrl: beforeImageUrl || '', afterImageUrl: afterImageUrl || '', createdAtISO: now, updatedAtISO: now });
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create result' });
    }
});

// PATCH /api/results/:id — admin only
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const item = await Result.findOneAndUpdate(
            { id: req.params.id },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true }
        );
        if (!item) return res.status(404).json({ error: 'Result not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update result' });
    }
});

// DELETE /api/results/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const result = await Result.deleteOne({ id: req.params.id });
        if (result.deletedCount === 0) return res.status(404).json({ error: 'Result not found' });
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete result' });
    }
});

module.exports = router;
