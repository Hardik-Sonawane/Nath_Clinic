const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    desc: { type: String, default: '' },
    createdAtISO: { type: String, default: () => new Date().toISOString() },
    updatedAtISO: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.models.Service || mongoose.model('Service', serviceSchema);
