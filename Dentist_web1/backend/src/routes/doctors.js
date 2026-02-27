const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Doctor = require('../models/Doctor');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/doctors — public
router.get('/', async (req, res) => {
    try {
        const items = await Doctor.find().sort({ order: 1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch doctors' });
    }
});

// POST /api/doctors — admin only
router.post('/', authenticate, async (req, res) => {
    try {
        const { name, role, initials, photoUrl } = req.body;
        if (!name || !role) return res.status(400).json({ error: 'name and role are required' });
        const count = await Doctor.countDocuments();
        const now = new Date().toISOString();
        const item = await Doctor.create({ id: uuidv4(), name, role, initials: initials || '', photoUrl: photoUrl || '', order: count, createdAtISO: now, updatedAtISO: now });
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create doctor' });
    }
});

// PATCH /api/doctors/:id — admin only
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const item = await Doctor.findOneAndUpdate(
            { id: req.params.id },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true }
        );
        if (!item) return res.status(404).json({ error: 'Doctor not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update doctor' });
    }
});

// DELETE /api/doctors/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const result = await Doctor.deleteOne({ id: req.params.id });
        if (result.deletedCount === 0) return res.status(404).json({ error: 'Doctor not found' });
        // Re-order remaining
        const remaining = await Doctor.find().sort({ order: 1 });
        await Promise.all(remaining.map((d, i) => Doctor.findOneAndUpdate({ id: d.id }, { order: i })));
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete doctor' });
    }
});

module.exports = router;
