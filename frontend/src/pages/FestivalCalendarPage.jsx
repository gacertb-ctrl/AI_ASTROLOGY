import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Star } from 'lucide-react'

const TAMIL_MONTHS = [
    'சித்திரை', 'வைகாசி', 'ஆனி', 'ஆடி', 'ஆவணி', 'புரட்டாசி',
    'ஐப்பசி', 'கார்த்திகை', 'மார்கழி', 'தை', 'மாசி', 'பங்குனி'
]

const FESTIVALS_2026 = {
    '2026-01-14': { name: 'Pongal', tamil: 'பொங்கல்', type: 'major' },
    '2026-01-15': { name: 'Mattu Pongal', tamil: 'மாட்டு பொங்கல்', type: 'major' },
    '2026-02-16': { name: 'Maha Shivaratri', tamil: 'மகா சிவராத்திரி', type: 'major' },
    '2026-03-14': { name: 'Holi', tamil: 'ஹோலி', type: 'festival' },
    '2026-04-02': { name: 'Ugadi', tamil: 'உகாதி', type: 'major' },
    '2026-04-14': { name: 'Tamil New Year', tamil: 'தமிழ் புத்தாண்டு', type: 'major' },
    '2026-04-21': { name: 'Ram Navami', tamil: 'ராம நவமி', type: 'festival' },
    '2026-05-05': { name: 'Akshaya Tritiya', tamil: 'அட்சய திருதியை', type: 'auspicious' },
    '2026-07-02': { name: 'Rath Yatra', tamil: 'ரத யாத்திரை', type: 'festival' },
    '2026-08-03': { name: 'Varalakshmi Vratam', tamil: 'வரலட்சுமி விரதம்', type: 'festival' },
    '2026-08-15': { name: 'Independence Day', tamil: 'சுதந்திர தினம்', type: 'national' },
    '2026-08-22': { name: 'Krishna Jayanti', tamil: 'கிருஷ்ண ஜெயந்தி', type: 'major' },
    '2026-09-05': { name: 'Ganesh Chaturthi', tamil: 'விநாயகர் சதுர்த்தி', type: 'major' },
    '2026-10-02': { name: 'Gandhi Jayanti', tamil: 'காந்தி ஜெயந்தி', type: 'national' },
    '2026-10-17': { name: 'Navaratri Begins', tamil: 'நவராத்திரி', type: 'major' },
    '2026-10-25': { name: 'Dussehra', tamil: 'விஜயதசமி', type: 'major' },
    '2026-11-04': { name: 'Karthigai Deepam', tamil: 'கார்த்திகை தீபம்', type: 'major' },
    '2026-11-14': { name: 'Diwali', tamil: 'தீபாவளி', type: 'major' },
    '2026-12-25': { name: 'Christmas', tamil: 'கிறிஸ்துமஸ்', type: 'festival' }
}

const FESTIVAL_COLORS = {
    major: 'bg-temple-maroon text-white',
    festival: 'bg-temple-gold text-white',
    auspicious: 'bg-green-600 text-white',
    national: 'bg-blue-600 text-white'
}

export default function FestivalCalendarPage() {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState(null)

    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()

    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const previousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1))
    }

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1))
    }

    const getFestival = (date) => {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`
        return FESTIVALS_2026[dateStr]
    }

    const renderCalendar = () => {
        const days = []

        // Empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="p-2"></div>)
        }

        // Days of the month
        for (let date = 1; date <= daysInMonth; date++) {
            const festival = getFestival(date)
            const isToday = new Date().getDate() === date &&
                new Date().getMonth() === month &&
                new Date().getFullYear() === year

            days.push(
                <motion.div
                    key={date}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedDate(festival ? { date, ...festival } : null)}
                    className={`p-2 min-h-[80px] border border-gray-200 rounded-lg cursor-pointer transition ${isToday ? 'ring-2 ring-temple-gold' : ''
                        } ${festival ? 'bg-gradient-to-br from-yellow-50 to-orange-50' : 'hover:bg-gray-50'}`}
                >
                    <div className="font-bold text-gray-700">{date}</div>
                    {festival && (
                        <div className={`mt-1 text-xs px-2 py-1 rounded ${FESTIVAL_COLORS[festival.type]}`}>
                            <div className="font-bold truncate">{festival.name}</div>
                            <div className="tamil-text text-xs truncate">{festival.tamil}</div>
                        </div>
                    )}
                </motion.div>
            )
        }

        return days
    }

    const upcomingFestivals = Object.entries(FESTIVALS_2026)
        .map(([date, festival]) => ({ date, ...festival }))
        .filter(f => new Date(f.date) >= new Date())
        .slice(0, 5)

    return (
        <div className="section-container">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-temple-maroon mb-2">
                    Festival Calendar
                </h1>
                <p className="text-xl text-gray-600 tamil-text">
                    திருவிழா நாட்காட்டி
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Calendar */}
                <div className="lg:col-span-2">
                    <div className="temple-card p-6">
                        {/* Month Navigation */}
                        <div className="flex items-center justify-between mb-6">
                            <button
                                onClick={previousMonth}
                                className="p-2 hover:bg-gray-100 rounded-full transition"
                            >
                                <ChevronLeft className="w-6 h-6 text-temple-maroon" />
                            </button>
                            <div className="text-center">
                                <h2 className="text-2xl font-bold text-temple-maroon">
                                    {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                </h2>
                                <p className="text-sm text-gray-600 tamil-text">
                                    {TAMIL_MONTHS[month]}
                                </p>
                            </div>
                            <button
                                onClick={nextMonth}
                                className="p-2 hover:bg-gray-100 rounded-full transition"
                            >
                                <ChevronRight className="w-6 h-6 text-temple-maroon" />
                            </button>
                        </div>

                        {/* Day Headers */}
                        <div className="grid grid-cols-7 gap-2 mb-2">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} className="text-center font-bold text-gray-600 p-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-2">
                            {renderCalendar()}
                        </div>
                    </div>

                    {/* Selected Festival Details */}
                    {selectedDate && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="temple-card p-6 mt-6"
                        >
                            <h3 className="text-2xl font-bold text-temple-maroon mb-2">
                                {selectedDate.name}
                            </h3>
                            <p className="text-xl tamil-text text-gray-700 mb-4">
                                {selectedDate.tamil}
                            </p>
                            <div className="flex items-center text-gray-600">
                                <CalendarIcon className="w-5 h-5 mr-2" />
                                <span>
                                    {new Date(year, month, selectedDate.date).toLocaleDateString('en-US', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </span>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Upcoming Festivals */}
                    <div className="temple-card p-6">
                        <h3 className="text-xl font-bold text-temple-maroon mb-4 flex items-center">
                            <Star className="w-5 h-5 mr-2" />
                            Upcoming Festivals
                        </h3>
                        <div className="space-y-3">
                            {upcomingFestivals.map((festival, idx) => (
                                <div key={idx} className="border-l-4 border-temple-gold pl-3 py-2">
                                    <div className="font-bold text-gray-800">{festival.name}</div>
                                    <div className="text-sm tamil-text text-gray-600">{festival.tamil}</div>
                                    <div className="text-xs text-gray-500 mt-1">
                                        {new Date(festival.date).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="temple-card p-6">
                        <h3 className="text-xl font-bold text-temple-maroon mb-4">
                            Festival Types
                        </h3>
                        <div className="space-y-2">
                            <div className="flex items-center">
                                <div className="w-4 h-4 bg-temple-maroon rounded mr-2"></div>
                                <span className="text-sm">Major Festivals</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-4 h-4 bg-temple-gold rounded mr-2"></div>
                                <span className="text-sm">Festivals</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-4 h-4 bg-green-600 rounded mr-2"></div>
                                <span className="text-sm">Auspicious Days</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-4 h-4 bg-blue-600 rounded mr-2"></div>
                                <span className="text-sm">National Holidays</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
