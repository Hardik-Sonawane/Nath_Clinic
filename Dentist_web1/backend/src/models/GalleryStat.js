const mongoose = require('mongoose');

const galleryStatSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    icon: { type: String, default: '⭐' },
    value: { type: String, required: true },
    label: { type: String, required: true },
    desc: { type: String, default: '' },
    order: { type: Number, default: 0 },
});

module.exports = mongoose.models.GalleryStat || mongoose.model('GalleryStat', galleryStatSchema);
