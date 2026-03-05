import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, TrendingUp, Star, Sparkles } from 'lucide-react'
import api from '../services/api'

const RASI_LIST = [
    { name: 'Mesham', tamil: 'மேஷம்', icon: '♈' },
    { name: 'Rishabam', tamil: 'ரிஷபம்', icon: '♉' },
    { name: 'Mithunam', tamil: 'மிதுனம்', icon: '♊' },
    { name: 'Kadagam', tamil: 'கடகம்', icon: '♋' },
    { name: 'Simmam', tamil: 'சிம்மம்', icon: '♌' },
    { name: 'Kanni', tamil: 'கன்னி', icon: '♍' },
    { name: 'Thulam', tamil: 'துலாம்', icon: '♎' },
    { name: 'Viruchigam', tamil: 'விருச்சிகம்', icon: '♏' },
    { name: 'Dhanusu', tamil: 'தனுசு', icon: '♐' },
    { name: 'Makaram', tamil: 'மகரம்', icon: '♑' },
    { name: 'Kumbam', tamil: 'கும்பம்', icon: '♒' },
    { name: 'Meenam', tamil: 'மீனம்', icon: '♓' },
]

export default function RasiPalanPage() {
    const [selectedRasi, setSelectedRasi] = useState('Mesham')
    const [period, setPeriod] = useState('daily') // daily, weekly, monthly
    const [predictions, setPredictions] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchPredictions()
    }, [selectedRasi, period])

    const fetchPredictions = async () => {
        setLoading(true)
        setError('')

        try {
            let response
            if (period === 'daily') {
                response = await api.predictions.getDaily(selectedRasi)
            } else if (period === 'weekly') {
                response = await api.predictions.getWeekly(selectedRasi)
            } else {
                response = await api.predictions.getMonthly(selectedRasi)
            }

            setPredictions(response.data)
        } catch (err) {
            setError('Failed to load predictions. Please try again.')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const getRasiInfo = (rasiName) => {
        return RASI_LIST.find(r => r.name === rasiName) || RASI_LIST[0]
    }

    const selectedRasiInfo = getRasiInfo(selectedRasi)

    return (
        <div className="section-container max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-temple-maroon mb-2">
                    ராசி பலன்
                </h1>
                <p className="text-gray-600">Rasi Palan - Zodiac Predictions</p>
            </div>

            {/* Period Selector */}
            <div className="flex justify-center gap-4 mb-8">
                <button
                    onClick={() => setPeriod('daily')}
                    className={`px-6 py-3 rounded-lg font-medium transition flex items-center gap-2 ${period === 'daily'
                            ? 'bg-temple-gold text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                >
                    <Calendar className="w-5 h-5" />
                    Daily
                </button>
                <button
                    onClick={() => setPeriod('weekly')}
                    className={`px-6 py-3 rounded-lg font-medium transition flex items-center gap-2 ${period === 'weekly'
                            ? 'bg-temple-gold text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                >
                    <TrendingUp className="w-5 h-5" />
                    Weekly
                </button>
                <button
                    onClick={() => setPeriod('monthly')}
                    className={`px-6 py-3 rounded-lg font-medium transition flex items-center gap-2 ${period === 'monthly'
                            ? 'bg-temple-gold text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                >
                    <Star className="w-5 h-5" />
                    Monthly
                </button>
            </div>

            {/* Rasi Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
                {RASI_LIST.map((rasi) => (
                    <motion.button
                        key={rasi.name}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedRasi(rasi.name)}
                        className={`temple-card p-4 text-center transition ${selectedRasi === rasi.name
                                ? 'ring-2 ring-temple-gold bg-temple-gold/10'
                                : 'hover:shadow-lg'
                            }`}
                    >
                        <div className="text-4xl mb-2">{rasi.icon}</div>
                        <div className="text-lg font-bold text-temple-maroon tamil-text">
                            {rasi.tamil}
                        </div>
                        <div className="text-sm text-gray-600">{rasi.name}</div>
                    </motion.button>
                ))}
            </div>

            {/* Predictions Display */}
            <div className="temple-card p-8">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-temple-gold"></div>
                        <p className="mt-4 text-gray-600">Loading predictions...</p>
                    </div>
                ) : error ? (
                    <div className="text-center py-12">
                        <p className="text-red-600">{error}</p>
                        <button
                            onClick={fetchPredictions}
                            className="mt-4 btn-gold"
                        >
                            Retry
                        </button>
                    </div>
                ) : predictions ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="text-6xl mb-4">{selectedRasiInfo.icon}</div>
                            <h2 className="text-3xl font-bold text-temple-maroon tamil-text mb-2">
                                {selectedRasiInfo.tamil}
                            </h2>
                            <p className="text-xl text-gray-700">{selectedRasiInfo.name}</p>
                            {predictions.date && (
                                <p className="text-sm text-gray-500 mt-2">
                                    {new Date(predictions.date).toLocaleDateString('en-IN', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            )}
                        </div>

                        {/* Prediction Content */}
                        <div className="space-y-6">
                            {/* Overall */}
                            {predictions.overall && (
                                <div className="bg-gradient-to-r from-temple-gold/10 to-temple-maroon/10 p-6 rounded-lg">
                                    <h3 className="text-xl font-bold text-temple-maroon mb-3 flex items-center">
                                        <Sparkles className="w-5 h-5 mr-2" />
                                        Overall Prediction
                                    </h3>
                                    <p className="text-gray-700 leading-relaxed">{predictions.overall}</p>
                                </div>
                            )}

                            {/* Career */}
                            {predictions.career && (
                                <div className="border-l-4 border-temple-gold pl-6">
                                    <h3 className="text-lg font-bold text-temple-maroon mb-2">
                                        💼 Career & Business
                                    </h3>
                                    <p className="text-gray-700">{predictions.career}</p>
                                </div>
                            )}

                            {/* Finance */}
                            {predictions.finance && (
                                <div className="border-l-4 border-green-500 pl-6">
                                    <h3 className="text-lg font-bold text-temple-maroon mb-2">
                                        💰 Finance
                                    </h3>
                                    <p className="text-gray-700">{predictions.finance}</p>
                                </div>
                            )}

                            {/* Health */}
                            {predictions.health && (
                                <div className="border-l-4 border-red-500 pl-6">
                                    <h3 className="text-lg font-bold text-temple-maroon mb-2">
                                        ❤️ Health
                                    </h3>
                                    <p className="text-gray-700">{predictions.health}</p>
                                </div>
                            )}

                            {/* Relationships */}
                            {predictions.relationships && (
                                <div className="border-l-4 border-pink-500 pl-6">
                                    <h3 className="text-lg font-bold text-temple-maroon mb-2">
                                        💕 Relationships
                                    </h3>
                                    <p className="text-gray-700">{predictions.relationships}</p>
                                </div>
                            )}

                            {/* Lucky Color */}
                            {predictions.lucky_color && (
                                <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
                                    <div className="text-2xl">🎨</div>
                                    <div>
                                        <p className="font-medium text-gray-700">Lucky Color</p>
                                        <p className="text-temple-maroon font-bold">{predictions.lucky_color}</p>
                                    </div>
                                </div>
                            )}

                            {/* Lucky Number */}
                            {predictions.lucky_number && (
                                <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
                                    <div className="text-2xl">🔢</div>
                                    <div>
                                        <p className="font-medium text-gray-700">Lucky Number</p>
                                        <p className="text-temple-maroon font-bold">{predictions.lucky_number}</p>
                                    </div>
                                </div>
                            )}

                            {/* Advice */}
                            {predictions.advice && (
                                <div className="bg-temple-cream p-6 rounded-lg border-2 border-temple-gold">
                                    <h3 className="text-lg font-bold text-temple-maroon mb-3">
                                        ✨ Advice
                                    </h3>
                                    <p className="text-gray-700 italic">{predictions.advice}</p>
                                </div>
                            )}
                        </div>

                        {/* Disclaimer */}
                        <div className="mt-8 text-center text-sm text-gray-500">
                            <p>These predictions are for entertainment purposes only.</p>
                            <p className="tamil-text">இந்த கணிப்புகள் பொழுதுபோக்கு நோக்கங்களுக்காக மட்டுமே.</p>
                        </div>
                    </motion.div>
                ) : null}
            </div>
        </div>
    )
}
