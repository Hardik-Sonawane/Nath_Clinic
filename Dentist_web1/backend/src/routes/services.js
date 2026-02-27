const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Service = require('../models/Service');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/services — public
router.get('/', async (req, res) => {
    try {
        const items = await Service.find().sort({ createdAtISO: 1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch services' });
    }
});

// POST /api/services — admin only
router.post('/', authenticate, async (req, res) => {
    try {
        const { title, desc } = req.body;
        if (!title) return res.status(400).json({ error: 'title is required' });
        const now = new Date().toISOString();
        const item = await Service.create({ id: uuidv4(), title, desc: desc || '', createdAtISO: now, updatedAtISO: now });
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create service' });
    }
});

// PATCH /api/services/:id — admin only
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const item = await Service.findOneAndUpdate(
            { id: req.params.id },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true }
        );
        if (!item) return res.status(404).json({ error: 'Service not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update service' });
    }
});

// DELETE /api/services/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const result = await Service.deleteOne({ id: req.params.id });
        if (result.deletedCount === 0) return res.status(404).json({ error: 'Service not found' });
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete service' });
    }
});

module.exports = router;
