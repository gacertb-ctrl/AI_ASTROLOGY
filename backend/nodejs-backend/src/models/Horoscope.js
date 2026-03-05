'use strict';

const mongoose = require('mongoose');

const PlanetPositionSchema = new mongoose.Schema({
    planet: String,
    rasi: String,
    degree: Number,
    retrograde: { type: Boolean, default: false },
}, { _id: false });

const HouseSchema = new mongoose.Schema({
    house_number: Number,
    rasi: String,
    lord: String,
    planets: [String],
}, { _id: false });

const BirthChartSchema = new mongoose.Schema({
    rasi: String,
    nakshatra: mongoose.Schema.Types.Mixed,
    lagnam: mongoose.Schema.Types.Mixed,
    planets: [PlanetPositionSchema],
    houses: [HouseSchema],
    dasa_system: { type: String, default: 'Vimshottari' },
    current_dasa: mongoose.Schema.Types.Mixed,
}, { _id: false });

const HoroscopeSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    birth_chart: BirthChartSchema,
    predictions: [mongoose.Schema.Types.Mixed],
}, { timestamps: { createdAt: 'generated_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('Horoscope', HoroscopeSchema);
