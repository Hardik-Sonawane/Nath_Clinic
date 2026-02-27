const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    role: { type: String, default: '' },
    initials: { type: String, default: '' },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    text: { type: String, required: true },
    approved: { type: Boolean, default: true },
    createdAtISO: { type: String, default: () => new Date().toISOString() },
    updatedAtISO: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema);
