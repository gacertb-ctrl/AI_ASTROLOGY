import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, Calendar, Clock, ArrowRight } from 'lucide-react'

export default function BookingSuccessPage() {
    const location = useLocation()
    const navigate = useNavigate()
    const { booking } = location.state || {}

    if (!booking) {
        navigate('/booking')
        return null
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="temple-card p-8 max-w-md w-full text-center"
            >
                {/* Success Icon */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <CheckCircle className="w-12 h-12 text-white" />
                </motion.div>

                <h1 className="text-3xl font-bold text-temple-maroon mb-2">
                    Booking Confirmed!
                </h1>
                <p className="text-xl text-green-600 mb-6 tamil-text">
                    முன்பதிவு உறுதி செய்யப்பட்டது!
                </p>

                {/* Booking Details */}
                <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
                    <p className="text-gray-600 text-sm mb-3">Booking ID</p>
                    <p className="font-bold text-lg mb-4">{booking.booking_id}</p>

                    <div className="space-y-3">
                        <div className="flex items-center text-gray-700">
                            <Calendar className="w-5 h-5 mr-3 text-temple-maroon" />
                            <span>{booking.booking_date}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                            <Clock className="w-5 h-5 mr-3 text-temple-maroon" />
                            <span>{booking.booking_time}</span>
                        </div>
                    </div>
                </div>

                {/* Confirmation Message */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-blue-800">
                        📧 A confirmation email has been sent with meeting details.
                    </p>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="btn-gold w-full flex items-center justify-center"
                    >
                        Go to Dashboard
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                    <button
                        onClick={() => navigate('/booking')}
                        className="w-full py-3 px-6 bg-white border-2 border-temple-maroon text-temple-maroon rounded-lg font-bold hover:bg-gray-50 transition"
                    >
                        Book Another Session
                    </button>
                </div>
            </motion.div>
        </div>
    )
}
