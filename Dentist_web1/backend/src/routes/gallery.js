const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Gallery = require('../models/Gallery');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/gallery — public
router.get('/', async (req, res) => {
    try {
        const items = await Gallery.find().sort({ createdAtISO: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch gallery' });
    }
});

// POST /api/gallery — admin only
router.post('/', authenticate, async (req, res) => {
    try {
        const { title, imageUrl, altText } = req.body;
        if (!title || !imageUrl) return res.status(400).json({ error: 'title and imageUrl are required' });
        const now = new Date().toISOString();
        const item = await Gallery.create({ id: uuidv4(), title, imageUrl, altText: altText || title, createdAtISO: now, updatedAtISO: now });
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create gallery item' });
    }
});

// PATCH /api/gallery/:id — admin only
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const item = await Gallery.findOneAndUpdate(
            { id: req.params.id },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true }
        );
        if (!item) return res.status(404).json({ error: 'Gallery item not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update gallery item' });
    }
});

// DELETE /api/gallery/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const result = await Gallery.deleteOne({ id: req.params.id });
        if (result.deletedCount === 0) return res.status(404).json({ error: 'Gallery item not found' });
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete gallery item' });
    }
});

module.exports = router;
