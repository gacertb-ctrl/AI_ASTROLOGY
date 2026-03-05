import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Clock, Star, Loader } from 'lucide-react'
import api from '../services/api'

export default function HoroscopePage() {
    const [formData, setFormData] = useState({
        name: '',
        date: '',
        time: '',
        latitude: '',
        longitude: '',
        place: '',
    })
    const [horoscope, setHoroscope] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await api.horoscope.generate({
                name: formData.name,
                birth_date: formData.date,
                birth_time: formData.time,
                latitude: parseFloat(formData.latitude),
                longitude: parseFloat(formData.longitude),
                timezone: 'Asia/Kolkata',
            })

            setHoroscope(response.data.data)
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to generate horoscope')
        } finally {
            setLoading(false)
        }
    }

    const useCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setFormData({
                        ...formData,
                        latitude: position.coords.latitude.toFixed(4),
                        longitude: position.coords.longitude.toFixed(4),
                    })
                },
                (error) => {
                    setError('Unable to get location. Please enter manually.')
                }
            )
        }
    }

    return (
        <div className="section-container max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="tamil-heading mb-4">ஜாதகம் உருவாக்கம்</h1>
                <p className="text-xl text-gray-600">Generate Your Birth Chart</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="temple-card p-8"
                >
                    <h2 className="text-2xl font-bold text-temple-maroon mb-6">Birth Details</h2>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                placeholder="Your name"
                            />
                        </div>

                        {/* Date of Birth */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Calendar className="w-4 h-4 inline mr-1" />
                                Date of Birth
                            </label>
                            <input
                                type="date"
                                required
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                            />
                        </div>

                        {/* Time of Birth */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Clock className="w-4 h-4 inline mr-1" />
                                Time of Birth
                            </label>
                            <input
                                type="time"
                                required
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                            />
                        </div>

                        {/* Place */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <MapPin className="w-4 h-4 inline mr-1" />
                                Place of Birth
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.place}
                                onChange={(e) => setFormData({ ...formData, place: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                placeholder="Chennai, Tamil Nadu"
                            />
                        </div>

                        {/* Coordinates */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Latitude
                                </label>
                                <input
                                    type="number"
                                    step="0.0001"
                                    required
                                    value={formData.latitude}
                                    onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                    placeholder="13.0827"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Longitude
                                </label>
                                <input
                                    type="number"
                                    step="0.0001"
                                    required
                                    value={formData.longitude}
                                    onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                    placeholder="80.2707"
                                />
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={useCurrentLocation}
                            className="w-full py-2 text-temple-maroon hover:text-temple-gold font-medium"
                        >
                            📍 Use Current Location
                        </button>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-gold flex items-center justify-center"
                        >
                            {loading ? (
                                <>
                                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Star className="w-5 h-5 mr-2" />
                                    Generate Horoscope
                                </>
                            )}
                        </button>
                    </form>
                </motion.div>

                {/* Results */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="temple-card p-8"
                >
                    {!horoscope ? (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                            <Star className="w-16 h-16 text-temple-gold mb-4" />
                            <h3 className="text-xl font-bold text-temple-maroon mb-2">
                                Your Birth Chart
                            </h3>
                            <p className="text-gray-600">
                                Enter your birth details to generate your horoscope
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div className="text-center pb-6 border-b border-gray-200">
                                <h3 className="text-2xl font-bold text-temple-maroon mb-2">
                                    {horoscope.name}
                                </h3>
                                <p className="text-gray-600">
                                    {new Date(horoscope.birth_date).toLocaleDateString()}
                                </p>
                            </div>

                            {/* Rasi */}
                            <div className="bg-temple-gold/10 rounded-lg p-4">
                                <h4 className="font-bold text-temple-maroon mb-2 tamil-text">ராசி</h4>
                                <p className="text-lg font-semibold tamil-text">
                                    {horoscope.rasi?.tamil_name}
                                </p>
                                <p className="text-sm text-gray-600">{horoscope.rasi?.name}</p>
                            </div>

                            {/* Nakshatra */}
                            <div className="bg-temple-gold/10 rounded-lg p-4">
                                <h4 className="font-bold text-temple-maroon mb-2 tamil-text">நட்சத்திரம்</h4>
                                <p className="text-lg font-semibold tamil-text">
                                    {horoscope.nakshatra?.tamil_name}
                                </p>
                                <p className="text-sm text-gray-600">{horoscope.nakshatra?.name}</p>
                                <p className="text-sm text-gray-600 mt-1">
                                    Pada: {horoscope.nakshatra?.pada}
                                </p>
                            </div>

                            {/* Lagna */}
                            <div className="bg-temple-gold/10 rounded-lg p-4">
                                <h4 className="font-bold text-temple-maroon mb-2 tamil-text">லக்னம்</h4>
                                <p className="text-lg font-semibold tamil-text">
                                    {horoscope.lagna?.tamil_name}
                                </p>
                                <p className="text-sm text-gray-600">{horoscope.lagna?.name}</p>
                            </div>

                            {/* Planetary Positions */}
                            {horoscope.planets && (
                                <div>
                                    <h4 className="font-bold text-temple-maroon mb-3">Planetary Positions</h4>
                                    <div className="space-y-2">
                                        {Object.entries(horoscope.planets).map(([planet, data]) => (
                                            <div key={planet} className="flex justify-between items-center py-2 border-b border-gray-100">
                                                <span className="font-medium capitalize">{planet}</span>
                                                <span className="text-gray-600 tamil-text">{data.rasi}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    )
}
