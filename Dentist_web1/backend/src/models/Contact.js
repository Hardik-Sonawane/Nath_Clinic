const mongoose = require('mongoose');

// Singleton — only one document exists (configKey = 'main')
const contactSchema = new mongoose.Schema({
    configKey: { type: String, default: 'main', unique: true },
    clinicName: { type: String, default: 'Nath Dental Care' },
    address: { type: String, default: '' },
    phonePrimary: { type: String, default: '' },
    phoneSecondary: { type: String, default: '' },
    email: { type: String, default: '' },
    googleMapsUrl: { type: String, default: '' },
    openingHours: { type: String, default: '' },
    updatedAtISO: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.models.Contact || mongoose.model('Contact', contactSchema);
