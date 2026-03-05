'use strict';

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const BirthPlaceSchema = new mongoose.Schema({
    name: String,
    latitude: Number,
    longitude: Number,
    timezone: { type: String, default: 'Asia/Kolkata' },
}, { _id: false });

const UserProfileSchema = new mongoose.Schema({
    name: { type: String, required: true },
    birth_date: Date,
    birth_time: String,        // "HH:MM"
    birth_place: BirthPlaceSchema,
    language: { type: String, enum: ['tamil', 'english'], default: 'english' },
    avatar: String,
    gender: String,
}, { _id: false });

const SubscriptionSchema = new mongoose.Schema({
    plan: { type: String, default: 'free' },
    status: { type: String, enum: ['active', 'expired', 'cancelled', 'trial'], default: 'trial' },
    expires_at: Date,
    features: [String],
}, { _id: false });

const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    password_hash: { type: String, required: true },
    role: { type: String, enum: ['user', 'astrologer', 'admin'], default: 'user' },
    profile: UserProfileSchema,
    subscription: { type: SubscriptionSchema, default: () => ({}) },
    is_active: { type: Boolean, default: true },
    is_verified: { type: Boolean, default: false },
    last_login: Date,
    refresh_token: String,
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

// Hash password before save
UserSchema.pre('save', async function (next) {
    if (!this.isModified('password_hash')) return next();
    this.password_hash = await bcrypt.hash(this.password_hash, 12);
    next();
});

// Compare password
UserSchema.methods.comparePassword = function (plain) {
    return bcrypt.compare(plain, this.password_hash);
};

// Strip sensitive fields from JSON output
UserSchema.methods.toJSON = function () {
    const obj = this.toObject();
    delete obj.password_hash;
    delete obj.refresh_token;
    return obj;
};

module.exports = mongoose.model('User', UserSchema);
