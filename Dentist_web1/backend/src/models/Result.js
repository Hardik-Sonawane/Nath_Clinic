const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    desc: { type: String, default: '' },
    beforeImageUrl: { type: String, default: '' },
    afterImageUrl: { type: String, default: '' },
    createdAtISO: { type: String, default: () => new Date().toISOString() },
    updatedAtISO: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.models.Result || mongoose.model('Result', resultSchema);
