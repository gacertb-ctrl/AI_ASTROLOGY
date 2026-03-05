import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, Calendar, MapPin, Bell, Lock, Trash2, Save, Loader } from 'lucide-react'
import { useAuthStore } from '../store'
import api from '../services/api'

export default function ProfilePage() {
    const { user, updateUser, token } = useAuthStore()
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })

    const [profileData, setProfileData] = useState({
        name: '',
        email: '',
        phone: '',
        birth_date: '',
        birth_time: '',
        birth_place: '',
        latitude: '',
        longitude: '',
    })

    const [preferences, setPreferences] = useState({
        language: 'tamil',
        notifications_enabled: true,
        daily_panchangam: true,
        weekly_predictions: false,
    })

    const [passwordData, setPasswordData] = useState({
        current_password: '',
        new_password: '',
        confirm_password: '',
    })

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.profile?.name || '',
                email: user.email || '',
                phone: user.profile?.phone || '',
                birth_date: user.profile?.birth_date || '',
                birth_time: user.profile?.birth_time || '',
                birth_place: user.profile?.birth_place || '',
                latitude: user.profile?.latitude || '',
                longitude: user.profile?.longitude || '',
            })
            setPreferences({
                language: user.preferences?.language || 'tamil',
                notifications_enabled: user.preferences?.notifications_enabled ?? true,
                daily_panchangam: user.preferences?.daily_panchangam ?? true,
                weekly_predictions: user.preferences?.weekly_predictions ?? false,
            })
        }
    }, [user])

    const handleSaveProfile = async () => {
        setSaving(true)
        setMessage({ type: '', text: '' })

        try {
            const response = await api.user.updateProfile(token, {
                profile: {
                    name: profileData.name,
                    phone: profileData.phone,
                    birth_date: profileData.birth_date,
                    birth_time: profileData.birth_time,
                    birth_place: profileData.birth_place,
                    latitude: parseFloat(profileData.latitude) || null,
                    longitude: parseFloat(profileData.longitude) || null,
                },
                preferences: preferences,
            })

            updateUser(response.data.user)
            setMessage({ type: 'success', text: 'Profile updated successfully!' })
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update profile' })
        } finally {
            setSaving(false)
        }
    }

    const handleChangePassword = async (e) => {
        e.preventDefault()

        if (passwordData.new_password !== passwordData.confirm_password) {
            setMessage({ type: 'error', text: 'Passwords do not match' })
            return
        }

        if (passwordData.new_password.length < 6) {
            setMessage({ type: 'error', text: 'Password must be at least 6 characters' })
            return
        }

        setSaving(true)
        setMessage({ type: '', text: '' })

        try {
            await api.user.changePassword(token, {
                current_password: passwordData.current_password,
                new_password: passwordData.new_password,
            })

            setMessage({ type: 'success', text: 'Password changed successfully!' })
            setPasswordData({ current_password: '', new_password: '', confirm_password: '' })
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.detail || 'Failed to change password' })
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="section-container max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-temple-maroon mb-2">Profile Settings</h1>
                <p className="text-gray-600 tamil-text">உங்கள் சுயவிவரத்தை நிர்வகிக்கவும்</p>
            </div>

            {/* Message */}
            {message.text && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                        }`}
                >
                    {message.text}
                </motion.div>
            )}

            <div className="space-y-6">
                {/* Personal Information */}
                <div className="temple-card p-6">
                    <h2 className="text-xl font-bold text-temple-maroon mb-4 flex items-center">
                        <User className="w-5 h-5 mr-2" />
                        Personal Information
                    </h2>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                value={profileData.name}
                                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input
                                type="email"
                                value={profileData.email}
                                disabled
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                            <input
                                type="tel"
                                value={profileData.phone}
                                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>

                {/* Birth Details */}
                <div className="temple-card p-6">
                    <h2 className="text-xl font-bold text-temple-maroon mb-4 flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        Birth Details
                    </h2>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                            <input
                                type="date"
                                value={profileData.birth_date}
                                onChange={(e) => setProfileData({ ...profileData, birth_date: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Time of Birth</label>
                            <input
                                type="time"
                                value={profileData.birth_time}
                                onChange={(e) => setProfileData({ ...profileData, birth_time: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Place of Birth</label>
                            <input
                                type="text"
                                value={profileData.birth_place}
                                onChange={(e) => setProfileData({ ...profileData, birth_place: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                placeholder="Chennai, Tamil Nadu"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Latitude</label>
                            <input
                                type="number"
                                step="0.0001"
                                value={profileData.latitude}
                                onChange={(e) => setProfileData({ ...profileData, latitude: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                placeholder="13.0827"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Longitude</label>
                            <input
                                type="number"
                                step="0.0001"
                                value={profileData.longitude}
                                onChange={(e) => setProfileData({ ...profileData, longitude: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                placeholder="80.2707"
                            />
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="temple-card p-6">
                    <h2 className="text-xl font-bold text-temple-maroon mb-4 flex items-center">
                        <Bell className="w-5 h-5 mr-2" />
                        Preferences
                    </h2>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-800">Language</p>
                                <p className="text-sm text-gray-600">Preferred language for content</p>
                            </div>
                            <select
                                value={preferences.language}
                                onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold"
                            >
                                <option value="tamil">தமிழ் (Tamil)</option>
                                <option value="english">English</option>
                            </select>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-800">Notifications</p>
                                <p className="text-sm text-gray-600">Receive notifications</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={preferences.notifications_enabled}
                                    onChange={(e) => setPreferences({ ...preferences, notifications_enabled: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-temple-gold/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-temple-gold"></div>
                            </label>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-800">Daily Panchangam</p>
                                <p className="text-sm text-gray-600">Get daily Panchangam updates</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={preferences.daily_panchangam}
                                    onChange={(e) => setPreferences({ ...preferences, daily_panchangam: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-temple-gold/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-temple-gold"></div>
                            </label>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-800">Weekly Predictions</p>
                                <p className="text-sm text-gray-600">Get weekly Rasi Palan</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={preferences.weekly_predictions}
                                    onChange={(e) => setPreferences({ ...preferences, weekly_predictions: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-temple-gold/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-temple-gold"></div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Save Button */}
                <button
                    onClick={handleSaveProfile}
                    disabled={saving}
                    className="w-full btn-gold flex items-center justify-center"
                >
                    {saving ? (
                        <>
                            <Loader className="w-5 h-5 mr-2 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="w-5 h-5 mr-2" />
                            Save Profile
                        </>
                    )}
                </button>

                {/* Change Password */}
                <div className="temple-card p-6">
                    <h2 className="text-xl font-bold text-temple-maroon mb-4 flex items-center">
                        <Lock className="w-5 h-5 mr-2" />
                        Change Password
                    </h2>

                    <form onSubmit={handleChangePassword} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                            <input
                                type="password"
                                value={passwordData.current_password}
                                onChange={(e) => setPasswordData({ ...passwordData, current_password: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                            <input
                                type="password"
                                value={passwordData.new_password}
                                onChange={(e) => setPasswordData({ ...passwordData, new_password: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                            <input
                                type="password"
                                value={passwordData.confirm_password}
                                onChange={(e) => setPasswordData({ ...passwordData, confirm_password: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full btn-gold flex items-center justify-center"
                        >
                            {saving ? (
                                <>
                                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                                    Changing...
                                </>
                            ) : (
                                'Change Password'
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
