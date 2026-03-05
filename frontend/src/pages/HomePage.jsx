import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Calendar, Users, MessageCircle, Star, TrendingUp, Heart, Zap } from 'lucide-react'

export default function HomePage() {
    const features = [
        {
            icon: <Calendar className="w-8 h-8" />,
            title: 'தினசரி பஞ்சாங்கம்',
            subtitle: 'Daily Panchangam',
            description: 'Accurate Tamil calendar with Tithi, Nakshatra, Yoga, and Karana',
            color: 'from-orange-400 to-red-500'
        },
        {
            icon: <Star className="w-8 h-8" />,
            title: 'ஜாதக உருவாக்கம்',
            subtitle: 'Horoscope Generation',
            description: 'Generate your personalized birth chart with Rasi, Nakshatra, and planetary positions',
            color: 'from-purple-400 to-pink-500'
        },
        {
            icon: <Heart className="w-8 h-8" />,
            title: 'திருமண பொருத்தம்',
            subtitle: 'Marriage Compatibility',
            description: 'Check 10 Porutham compatibility for marriage matching',
            color: 'from-pink-400 to-rose-500'
        },
        {
            icon: <MessageCircle className="w-8 h-8" />,
            title: 'AI ஜோதிட உதவியாளர்',
            subtitle: 'AI Astrology Assistant',
            description: 'Chat with AI in Tamil or English for instant astrology guidance',
            color: 'from-blue-400 to-cyan-500'
        },
        {
            icon: <TrendingUp className="w-8 h-8" />,
            title: 'ராசி பலன்',
            subtitle: 'Rasi Palan',
            description: 'Daily, weekly, and monthly predictions for all zodiac signs',
            color: 'from-green-400 to-emerald-500'
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: 'நல்ல நாள்',
            subtitle: 'Auspicious Days',
            description: 'Find the best days for important events and ceremonies',
            color: 'from-yellow-400 to-orange-500'
        }
    ]

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-temple-maroon via-red-900 to-temple-maroon py-20 px-4">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                    }}></div>
                </div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <div className="text-6xl mb-6">🕉️</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tamil-text">
                            AI ஜோதிடம்
                        </h1>
                        <h2 className="text-3xl md:text-4xl font-bold text-temple-gold mb-6">
                            AI-Powered South Indian Astrology
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            Experience the ancient wisdom of Tamil astrology enhanced with modern AI technology
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/signup" className="btn-gold text-lg px-8 py-4">
                                <Sparkles className="w-5 h-5 inline mr-2" />
                                Get Started Free
                            </Link>
                            <Link to="/panchangam" className="bg-white text-temple-maroon px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition text-lg">
                                View Today's Panchangam
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 bg-temple-cream">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold text-temple-maroon mb-4">
                            Our Services
                        </h2>
                        <p className="text-xl text-gray-600 tamil-text">
                            எங்கள் சேவைகள்
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="temple-card p-6 hover:shadow-2xl transition-all"
                            >
                                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-4`}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-temple-maroon mb-1 tamil-text">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-temple-gold font-medium mb-3">
                                    {feature.subtitle}
                                </p>
                                <p className="text-gray-600">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-4xl font-bold text-temple-maroon mb-6">
                                Why Choose AI Jothidam?
                            </h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-temple-gold flex items-center justify-center text-white flex-shrink-0">✓</div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">Authentic Tamil Astrology</h3>
                                        <p className="text-gray-600">Based on traditional South Indian Vedic astrology principles</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-temple-gold flex items-center justify-center text-white flex-shrink-0">✓</div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">AI-Powered Insights</h3>
                                        <p className="text-gray-600">Get instant answers to your astrology questions in Tamil or English</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-temple-gold flex items-center justify-center text-white flex-shrink-0">✓</div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">Accurate Calculations</h3>
                                        <p className="text-gray-600">Using Swiss Ephemeris for precise planetary positions</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-temple-gold flex items-center justify-center text-white flex-shrink-0">✓</div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">Free to Use</h3>
                                        <p className="text-gray-600">Access all features completely free of charge</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="temple-card p-8 bg-gradient-to-br from-temple-gold/10 to-temple-maroon/10">
                                <div className="text-center">
                                    <div className="text-6xl mb-4">📱</div>
                                    <h3 className="text-2xl font-bold text-temple-maroon mb-4">
                                        Available Everywhere
                                    </h3>
                                    <p className="text-gray-700 mb-6">
                                        Access from any device - desktop, tablet, or mobile
                                    </p>
                                    <div className="flex justify-center gap-4">
                                        <div className="text-4xl">💻</div>
                                        <div className="text-4xl">📱</div>
                                        <div className="text-4xl">⌚</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-temple-maroon to-red-900">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Start Your Astrology Journey Today
                        </h2>
                        <p className="text-xl text-white/90 mb-8 tamil-text">
                            இன்றே உங்கள் ஜோதிட பயணத்தை தொடங்குங்கள்
                        </p>
                        <Link to="/signup" className="btn-gold text-lg px-8 py-4 inline-block">
                            <Sparkles className="w-5 h-5 inline mr-2" />
                            Create Free Account
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-temple-maroon text-white py-8 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="text-3xl mb-4">🕉️</div>
                    <p className="text-temple-gold font-bold mb-2">AI Jothidam</p>
                    <p className="text-white/80 text-sm">
                        Combining ancient wisdom with modern technology
                    </p>
                    <p className="text-white/60 text-xs mt-4">
                        © 2026 AI Astrology Platform. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    )
}
