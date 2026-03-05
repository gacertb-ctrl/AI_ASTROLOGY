'use strict';

const mongoose = require('mongoose');

const EventTrackSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    event_type: { type: String, required: true }, // page_view, feature_use, payment, booking, etc.
    event_name: { type: String, required: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
}, {
    timestamps: { createdAt: 'timestamp', updatedAt: false }, // Use 'timestamp' for creation
});

// Indexes for faster aggregation and querying
EventTrackSchema.index({ user_id: 1, timestamp: -1 });
EventTrackSchema.index({ event_type: 1, timestamp: -1 });

module.exports = mongoose.model('EventTrack', EventTrackSchema);
