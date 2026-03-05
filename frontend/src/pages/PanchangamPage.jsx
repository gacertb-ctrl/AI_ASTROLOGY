import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Sun, Moon, Star, Clock, Loader } from 'lucide-react'
import api from '../services/api'
import { format } from 'date-fns'

export default function PanchangamPage() {
    const [panchangam, setPanchangam] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [location, setLocation] = useState({
        latitude: 13.0827, // Chennai default
        longitude: 80.2707,
    })

    useEffect(() => {
        fetchPanchangam()
    }, [])

    const fetchPanchangam = async () => {
        try {
            setLoading(true)
            const response = await api.panchangam.getToday(
                location.latitude,
                location.longitude
            )
            setPanchangam(response.data.data)
            setError(null)
        } catch (err) {
            setError('Failed to load Panchangam. Please try again.')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="section-container flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <Loader className="w-12 h-12 text-temple-gold animate-spin mx-auto mb-4" />
                    <p className="text-gray-600">Loading Panchangam...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="section-container">
                <div className="temple-card p-8 text-center">
                    <p className="text-red-600 mb-4">{error}</p>
                    <button onClick={fetchPanchangam} className="btn-gold">
                        Retry
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="section-container">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="tamil-heading mb-4">இன்றைய பஞ்சாங்கம்</h1>
                <p className="text-xl text-gray-600">
                    {panchangam?.date && format(new Date(panchangam.date), 'EEEE, MMMM dd, yyyy')}
                </p>
                <p className="tamil-text text-temple-gold text-lg mt-2">
                    {panchangam?.tamil_month} - {panchangam?.tamil_day}
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Lagnam */}
                <PanchangamCard
                    icon={<Sun className="w-8 h-8 text-temple-gold" />}
                    title="லக்னம்"
                    subtitle="Lagnam"
                    value={panchangam?.lagnam}
                />

                {/* Tithi */}
                <PanchangamCard
                    icon={<Moon className="w-8 h-8 text-temple-gold" />}
                    title="திதி"
                    subtitle="Tithi"
                    value={panchangam?.tithi?.name}
                    tamilValue={panchangam?.tithi?.tamil_name}
                />

                {/* Sraardha Thithi */}
                <PanchangamCard
                    icon={<Moon className="w-8 h-8 text-temple-gold" />}
                    title="ஸ்ரார்த திதி"
                    subtitle="Sraardha Thithi"
                    value={panchangam?.sraardha_thithi}
                />

                {/* Nakshatra */}
                <PanchangamCard
                    icon={<Star className="w-8 h-8 text-temple-gold" />}
                    title="நட்சத்திரம்"
                    subtitle="Star / Nakshatra"
                    value={panchangam?.nakshatra?.name}
                    tamilValue={panchangam?.nakshatra?.tamil_name}
                />

                {/* Yoga */}
                <PanchangamCard
                    icon={<Sun className="w-8 h-8 text-temple-gold" />}
                    title="யோகம்"
                    subtitle="Yoga"
                    value={panchangam?.yoga?.name}
                    tamilValue={panchangam?.yoga?.tamil_name}
                />

                {/* Karana */}
                <PanchangamCard
                    icon={<Calendar className="w-8 h-8 text-temple-gold" />}
                    title="கரணம்"
                    subtitle="Karana"
                    value={panchangam?.karana?.name}
                    tamilValue={panchangam?.karana?.tamil_name}
                />

                {/* Naal */}
                <PanchangamCard
                    icon={<Calendar className="w-8 h-8 text-temple-gold" />}
                    title="நாள்"
                    subtitle="Naal"
                    value={panchangam?.naal}
                />

                {/* Nalla Neram AM */}
                <PanchangamCard
                    icon={<Clock className="w-8 h-8 text-temple-gold" />}
                    title="காலை நல்ல நேரம்"
                    subtitle="AM Nalla Neram"
                    value={panchangam?.nalla_neram_am}
                />

                {/* Nalla Neram PM */}
                <PanchangamCard
                    icon={<Clock className="w-8 h-8 text-temple-gold" />}
                    title="மாலை நல்ல நேரம்"
                    subtitle="PM Nalla Neram"
                    value={panchangam?.nalla_neram_pm}
                />

                {/* Gowri Nalla Neram AM */}
                <PanchangamCard
                    icon={<Clock className="w-8 h-8 text-temple-gold" />}
                    title="காலை கௌரி நேரம்"
                    subtitle="AM Gowri Nalla Neram"
                    value={panchangam?.gowri_nalla_neram_am}
                />

                {/* Gowri Nalla Neram PM */}
                <PanchangamCard
                    icon={<Clock className="w-8 h-8 text-temple-gold" />}
                    title="மாலை கௌரி நேரம்"
                    subtitle="PM Gowri Nalla Neram"
                    value={panchangam?.gowri_nalla_neram_pm}
                />

                {/* Raahu Kaalam */}
                <PanchangamCard
                    icon={<Clock className="w-8 h-8 text-red-600" />}
                    title="இராகு காலம்"
                    subtitle="Raahu Kaalam"
                    value={panchangam?.raahu_kaalam}
                />

                {/* Yemagandam */}
                <PanchangamCard
                    icon={<Clock className="w-8 h-8 text-red-600" />}
                    title="எமகண்டம்"
                    subtitle="Yemagandam"
                    value={panchangam?.yemagandam}
                />

                {/* Kuligai */}
                <PanchangamCard
                    icon={<Clock className="w-8 h-8 text-temple-gold" />}
                    title="குளிகை"
                    subtitle="Kuligai"
                    value={panchangam?.kuligai}
                />

                {/* Soolam */}
                <PanchangamCard
                    icon={<Star className="w-8 h-8 text-temple-gold" />}
                    title="சூலம்"
                    subtitle="Soolam"
                    value={panchangam?.soolam}
                />

                {/* Parigaram */}
                <PanchangamCard
                    icon={<Star className="w-8 h-8 text-temple-gold" />}
                    title="பரிகாரம்"
                    subtitle="Parigaram"
                    value={panchangam?.parigaram}
                />

                {/* Chandirashtamam */}
                <PanchangamCard
                    icon={<Moon className="w-8 h-8 text-temple-gold" />}
                    title="சந்திராஷ்டமம்"
                    subtitle="Chandirashtamam"
                    value={panchangam?.chandirashtamam}
                />

                {/* Subakariyam */}
                <PanchangamCard
                    icon={<Star className="w-8 h-8 text-temple-gold" />}
                    title="சுபகாரியம்"
                    subtitle="Subakariyam"
                    value={panchangam?.subakariyam}
                />

                {/* Sunrise */}
                <PanchangamCard
                    icon={<Sun className="w-8 h-8 text-temple-gold" />}
                    title="சூரிய உதயம்"
                    subtitle="Sun Rise"
                    value={panchangam?.sunrise}
                />

                {/* Sunset */}
                <PanchangamCard
                    icon={<Moon className="w-8 h-8 text-temple-gold" />}
                    title="சூரிய அஸ்தமனம்"
                    subtitle="Sunset"
                    value={panchangam?.sunset}
                />
            </div>

            {/* Auspicious Status */}
            {panchangam?.auspicious && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 temple-card p-6 bg-gradient-to-r from-temple-gold/10 to-temple-maroon/10"
                >
                    <div className="flex items-center justify-center mb-4">
                        <Star className="w-6 h-6 text-temple-gold mr-2" />
                        <h3 className="text-xl font-bold text-temple-maroon tamil-text">
                            சுப நாள்
                        </h3>
                    </div>
                    <p className="text-center text-gray-700">
                        Today is an auspicious day for important activities
                    </p>
                </motion.div>
            )}

            {/* Special Notes */}
            {panchangam?.special_notes && panchangam.special_notes.length > 0 && (
                <div className="mt-8 temple-card p-6">
                    <h3 className="text-lg font-bold text-temple-maroon mb-4 tamil-text">
                        சிறப்பு குறிப்புகள்
                    </h3>
                    <ul className="space-y-2">
                        {panchangam.special_notes.map((note, index) => (
                            <li key={index} className="flex items-start">
                                <span className="text-temple-gold mr-2">•</span>
                                <span className="text-gray-700">{note}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

function PanchangamCard({ icon, title, subtitle, value, tamilValue }) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="temple-card p-6"
        >
            <div className="flex items-center mb-4">
                {icon}
                <div className="ml-3">
                    <h3 className="tamil-text font-bold text-temple-maroon">{title}</h3>
                    <p className="text-sm text-gray-600">{subtitle}</p>
                </div>
            </div>
            <div className="text-center">
                {tamilValue && (
                    <p className="tamil-text text-lg text-temple-gold mb-1">{tamilValue}</p>
                )}
                <p className="text-gray-700 font-medium">{value}</p>
            </div>
        </motion.div>
    )
}
