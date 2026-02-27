const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    patientName: { type: String, required: true },
    mobileNumber: { type: String, required: true },
    email: { type: String, default: '' },
    dateISO: { type: String, required: true },
    time: { type: String, required: true },
    service: { type: String, default: '' },
    status: { type: String, default: 'PENDING' },
    notes: { type: String, default: '' },
    createdAtISO: { type: String, default: () => new Date().toISOString() },
    updatedAtISO: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);
