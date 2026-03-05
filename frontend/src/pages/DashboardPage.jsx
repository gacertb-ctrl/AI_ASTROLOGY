import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Star, MessageCircle, Heart, TrendingUp, Clock } from 'lucide-react'
import { useAuthStore, usePanchangamStore } from '../store'
import api from '../services/api'

export default function DashboardPage() {
    const { user } = useAuthStore()
    const { todayPanchangam, setTodayPanchangam } = usePanchangamStore()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            // Fetch today's Panchangam
            const response = await api.panchangam.getToday(13.0827, 80.2707)
            setTodayPanchangam(response.data.data)
        } catch (error) {
            console.error('Error fetching dashboard data:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="section-container">
            {/* Welcome Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-temple-maroon mb-2">
                    Welcome back, {user?.profile?.name || 'User'}!
                </h1>
                <p className="text-gray-600 tamil-text">வணக்கம்! உங்கள் ஜோதிட பயணத்தை தொடருங்கள்</p>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    icon={<Calendar className="w-8 h-8 text-temple-gold" />}
                    title="Today's Panchangam"
                    value={todayPanchangam?.tamil_day || 'Loading...'}
                    link="/panchangam"
                />
                <StatCard
                    icon={<Star className="w-8 h-8 text-temple-gold" />}
                    title="Your Nakshatra"
                    value={user?.horoscope?.nakshatra || 'Not Set'}
                    link="/horoscope"
                />
                <StatCard
                    icon={<MessageCircle className="w-8 h-8 text-temple-gold" />}
                    title="AI Assistant"
                    value="Ask Anything"
                    link="/chat"
                />
                <StatCard
                    icon={<Heart className="w-8 h-8 text-temple-gold" />}
                    title="Compatibility"
                    value="Check Match"
                    link="/compatibility"
                />
            </div>

            {/* Today's Highlights */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Today's Panchangam Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="temple-card p-6"
                >
                    <div className="flex items-center mb-4">
                        <Calendar className="w-6 h-6 text-temple-gold mr-2" />
                        <h2 className="text-xl font-bold text-temple-maroon tamil-text">
                            இன்றைய பஞ்சாங்கம்
                        </h2>
                    </div>
                    {loading ? (
                        <p className="text-gray-600">Loading...</p>
                    ) : (
                        <div className="space-y-3">
                            <InfoRow label="Tithi" value={todayPanchangam?.tithi?.tamil_name} />
                            <InfoRow label="Nakshatra" value={todayPanchangam?.nakshatra?.tamil_name} />
                            <InfoRow label="Yoga" value={todayPanchangam?.yoga?.tamil_name} />
                            {todayPanchangam?.auspicious && (
                                <div className="mt-4 p-3 bg-temple-gold/10 rounded-lg">
                                    <p className="text-temple-maroon font-semibold tamil-text">
                                        ⭐ சுப நாள்
                                    </p>
                                </div>
                            )}
                            <Link to="/panchangam" className="block mt-4 text-temple-maroon hover:text-temple-gold font-semibold">
                                View Full Panchangam →
                            </Link>
                        </div>
                    )}
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="temple-card p-6"
                >
                    <div className="flex items-center mb-4">
                        <TrendingUp className="w-6 h-6 text-temple-gold mr-2" />
                        <h2 className="text-xl font-bold text-temple-maroon">Quick Actions</h2>
                    </div>
                    <div className="space-y-3">
                        <ActionButton
                            icon={<MessageCircle className="w-5 h-5" />}
                            text="Chat with AI Assistant"
                            subtext="Get instant astrology guidance"
                            link="/chat"
                        />
                        <ActionButton
                            icon={<Star className="w-5 h-5" />}
                            text="Generate Horoscope"
                            subtext="Create your birth chart"
                            link="/horoscope"
                        />
                        <ActionButton
                            icon={<Heart className="w-5 h-5" />}
                            text="Check Compatibility"
                            subtext="Marriage matching"
                            link="/compatibility"
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

function StatCard({ icon, title, value, link }) {
    return (
        <Link to={link}>
            <motion.div
                whileHover={{ scale: 1.05 }}
                className="temple-card p-6 cursor-pointer"
            >
                <div className="flex items-center mb-3">
                    {icon}
                </div>
                <h3 className="text-sm text-gray-600 mb-1">{title}</h3>
                <p className="text-lg font-bold text-temple-maroon tamil-text">{value}</p>
            </motion.div>
        </Link>
    )
}

function InfoRow({ label, value }) {
    return (
        <div className="flex justify-between items-center">
            <span className="text-gray-600">{label}:</span>
            <span className="font-semibold text-temple-maroon tamil-text">{value}</span>
        </div>
    )
}

function ActionButton({ icon, text, subtext, link }) {
    return (
        <Link to={link}>
            <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center p-3 rounded-lg hover:bg-temple-gold/10 transition cursor-pointer"
            >
                <div className="w-10 h-10 bg-temple-gold/20 rounded-lg flex items-center justify-center mr-3 text-temple-maroon">
                    {icon}
                </div>
                <div>
                    <p className="font-semibold text-temple-maroon">{text}</p>
                    <p className="text-sm text-gray-600">{subtext}</p>
                </div>
            </motion.div>
        </Link>
    )
}
