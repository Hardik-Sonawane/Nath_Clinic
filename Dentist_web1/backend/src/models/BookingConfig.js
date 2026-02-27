const mongoose = require('mongoose');

// Singleton — only one document exists (configKey = 'main')
const bookingConfigSchema = new mongoose.Schema({
    configKey: { type: String, default: 'main', unique: true },
    services: { type: [String], default: [] },
    timeSlots: { type: [String], default: [] },
    unavailableSlots: { type: [String], default: [] },
    updatedAtISO: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.models.BookingConfig || mongoose.model('BookingConfig', bookingConfigSchema);
