const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    initials: { type: String, default: '' },
    photoUrl: { type: String, default: '' },
    order: { type: Number, default: 0 },
    createdAtISO: { type: String, default: () => new Date().toISOString() },
    updatedAtISO: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.models.Doctor || mongoose.model('Doctor', doctorSchema);
