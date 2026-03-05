import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, User, Calendar, Loader, CheckCircle, XCircle } from 'lucide-react'
import api from '../services/api'

export default function CompatibilityPage() {
    const [formData, setFormData] = useState({
        male_name: '',
        male_nakshatra: '',
        male_rasi: '',
        female_name: '',
        female_nakshatra: '',
        female_rasi: '',
    })
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const nakshatras = [
        'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
        'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
        'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
        'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta',
        'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
    ]

    const rasis = [
        'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
        'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
    ]

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await api.compatibility.check(formData)
            setResult(response.data.data)
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to check compatibility')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="section-container max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="tamil-heading mb-4">திருமண பொருத்தம்</h1>
                <p className="text-xl text-gray-600">Marriage Compatibility Check</p>
                <p className="text-sm text-gray-500 mt-2">10 Porutham Analysis</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="temple-card p-8"
                >
                    <h2 className="text-2xl font-bold text-temple-maroon mb-6">Enter Details</h2>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Male Details */}
                        <div className="bg-blue-50 rounded-lg p-4">
                            <h3 className="font-bold text-blue-900 mb-4 flex items-center">
                                <User className="w-5 h-5 mr-2" />
                                Groom Details
                            </h3>

                            <div className="space-y-4">
                                <input
                                    type="text"
                                    required
                                    value={formData.male_name}
                                    onChange={(e) => setFormData({ ...formData, male_name: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                    placeholder="Groom's name"
                                />

                                <select
                                    required
                                    value={formData.male_nakshatra}
                                    onChange={(e) => setFormData({ ...formData, male_nakshatra: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                >
                                    <option value="">Select Nakshatra</option>
                                    {nakshatras.map((nak) => (
                                        <option key={nak} value={nak}>{nak}</option>
                                    ))}
                                </select>

                                <select
                                    required
                                    value={formData.male_rasi}
                                    onChange={(e) => setFormData({ ...formData, male_rasi: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                >
                                    <option value="">Select Rasi</option>
                                    {rasis.map((rasi) => (
                                        <option key={rasi} value={rasi}>{rasi}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Female Details */}
                        <div className="bg-pink-50 rounded-lg p-4">
                            <h3 className="font-bold text-pink-900 mb-4 flex items-center">
                                <User className="w-5 h-5 mr-2" />
                                Bride Details
                            </h3>

                            <div className="space-y-4">
                                <input
                                    type="text"
                                    required
                                    value={formData.female_name}
                                    onChange={(e) => setFormData({ ...formData, female_name: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                    placeholder="Bride's name"
                                />

                                <select
                                    required
                                    value={formData.female_nakshatra}
                                    onChange={(e) => setFormData({ ...formData, female_nakshatra: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                >
                                    <option value="">Select Nakshatra</option>
                                    {nakshatras.map((nak) => (
                                        <option key={nak} value={nak}>{nak}</option>
                                    ))}
                                </select>

                                <select
                                    required
                                    value={formData.female_rasi}
                                    onChange={(e) => setFormData({ ...formData, female_rasi: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent"
                                >
                                    <option value="">Select Rasi</option>
                                    {rasis.map((rasi) => (
                                        <option key={rasi} value={rasi}>{rasi}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-gold flex items-center justify-center"
                        >
                            {loading ? (
                                <>
                                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                                    Checking...
                                </>
                            ) : (
                                <>
                                    <Heart className="w-5 h-5 mr-2" />
                                    Check Compatibility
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
                    {!result ? (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                            <Heart className="w-16 h-16 text-temple-gold mb-4" />
                            <h3 className="text-xl font-bold text-temple-maroon mb-2">
                                Compatibility Results
                            </h3>
                            <p className="text-gray-600">
                                Enter both partners' details to check 10 Porutham compatibility
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Overall Score */}
                            <div className="text-center pb-6 border-b border-gray-200">
                                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-temple-gold to-temple-maroon flex items-center justify-center">
                                    <span className="text-3xl font-bold text-white">
                                        {result.total_score}/10
                                    </span>
                                </div>
                                <h3 className="text-2xl font-bold text-temple-maroon mb-2">
                                    {result.male_name} & {result.female_name}
                                </h3>
                                <p className={`text-lg font-semibold ${result.overall_compatibility === 'Excellent' ? 'text-green-600' :
                                        result.overall_compatibility === 'Good' ? 'text-blue-600' :
                                            result.overall_compatibility === 'Average' ? 'text-yellow-600' :
                                                'text-red-600'
                                    }`}>
                                    {result.overall_compatibility} Match
                                </p>
                            </div>

                            {/* Porutham Details */}
                            <div>
                                <h4 className="font-bold text-temple-maroon mb-4 tamil-text">
                                    பொருத்தம் விவரங்கள்
                                </h4>
                                <div className="space-y-3">
                                    {result.poruthams?.map((porutham, index) => (
                                        <PoruthamItem key={index} porutham={porutham} />
                                    ))}
                                </div>
                            </div>

                            {/* Recommendations */}
                            {result.recommendations && (
                                <div className="bg-temple-cream rounded-lg p-4">
                                    <h4 className="font-bold text-temple-maroon mb-2">Recommendations</h4>
                                    <p className="text-sm text-gray-700">{result.recommendations}</p>
                                </div>
                            )}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    )
}

function PoruthamItem({ porutham }) {
    const isMatch = porutham.match

    return (
        <div className={`flex items-center justify-between p-3 rounded-lg ${isMatch ? 'bg-green-50' : 'bg-red-50'
            }`}>
            <div className="flex items-center">
                {isMatch ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                ) : (
                    <XCircle className="w-5 h-5 text-red-600 mr-3" />
                )}
                <div>
                    <p className="font-semibold text-gray-800">{porutham.name}</p>
                    <p className="text-sm text-gray-600 tamil-text">{porutham.tamil_name}</p>
                </div>
            </div>
            <span className={`font-bold ${isMatch ? 'text-green-600' : 'text-red-600'}`}>
                {isMatch ? '✓' : '✗'}
            </span>
        </div>
    )
}
