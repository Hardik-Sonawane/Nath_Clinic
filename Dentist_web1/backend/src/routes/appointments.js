const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Appointment = require('../models/Appointment');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/appointments — admin only (protected)
router.get('/', authenticate, async (req, res) => {
    try {
        const items = await Appointment.find().sort({ createdAtISO: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch appointments' });
    }
});

// POST /api/appointments — public (patients submit booking from website)
router.post('/', async (req, res) => {
    try {
        const { patientName, mobileNumber, dateISO, time, service } = req.body;
        if (!patientName || !mobileNumber || !dateISO || !time) {
            return res.status(400).json({ error: 'patientName, mobileNumber, dateISO and time are required' });
        }
        const now = new Date().toISOString();
        const item = await Appointment.create({
            id: uuidv4(),
            patientName, mobileNumber,
            email: req.body.email || '',
            dateISO, time,
            service: service || '',
            status: 'PENDING',
            notes: req.body.notes || '',
            createdAtISO: now, updatedAtISO: now
        });
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create appointment' });
    }
});

// PATCH /api/appointments/:id — admin only (change status etc.)
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const item = await Appointment.findOneAndUpdate(
            { id: req.params.id },
            { ...req.body, updatedAtISO: new Date().toISOString() },
            { new: true }
        );
        if (!item) return res.status(404).json({ error: 'Appointment not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update appointment' });
    }
});

// DELETE /api/appointments/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const result = await Appointment.deleteOne({ id: req.params.id });
        if (result.deletedCount === 0) return res.status(404).json({ error: 'Appointment not found' });
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete appointment' });
    }
});

module.exports = router;
