const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    badge: { type: String, default: '' },
    title: { type: String, required: true },
    desc: { type: String, default: '' },
    active: { type: Boolean, default: true },
    createdAtISO: { type: String, default: () => new Date().toISOString() },
    updatedAtISO: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.models.Offer || mongoose.model('Offer', offerSchema);
