import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Video, Phone, MessageSquare, User, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store'
import axios from 'axios'

const BOOKING_TYPES = [
    { id: 'video', name: 'Video Call', icon: Video, duration: 30, price: 499 },
    { id: 'call', name: 'Phone Call', icon: Phone, duration: 30, price: 399 },
    { id: 'chat', name: 'Chat Session', icon: MessageSquare, duration: 30, price: 299 }
]

export default function BookingPage() {
    const navigate = useNavigate()
    const { user, isAuthenticated } = useAuthStore()
    const [step, setStep] = useState(1)
    const [selectedType, setSelectedType] = useState(null)
    const [selectedDate, setSelectedDate] = useState('')
    const [selectedTime, setSelectedTime] = useState('')
    const [availableSlots, setAvailableSlots] = useState([])
    const [loading, setLoading] = useState(false)
    const [notes, setNotes] = useState('')

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: '/booking' } })
        }
    }, [isAuthenticated, navigate])

    useEffect(() => {
        if (selectedDate) {
            fetchAvailableSlots(selectedDate)
        }
    }, [selectedDate])

    const fetchAvailableSlots = async (date) => {
        try {
            const response = await axios.get(
                `http://localhost:8000/api/v1/booking/slots/available?date=${date}`
            )
            setAvailableSlots(response.data.slots)
        } catch (error) {
            console.error('Failed to fetch slots:', error)
        }
    }

    const handleBooking = async () => {
        if (!selectedType || !selectedDate || !selectedTime) {
            alert('Please select all required fields')
            return
        }

        setLoading(true)
        try {
            const response = await axios.post('http://localhost:8000/api/v1/booking/bookings/create', {
                user_id: user.id,
                astrologer_id: 'default',
                booking_date: selectedDate,
                booking_time: selectedTime,
                duration_minutes: selectedType.duration,
                type: selectedType.id,
                notes: notes
            })

            // Navigate to payment or success page
            navigate('/booking-success', {
                state: { booking: response.data.booking }
            })
        } catch (error) {
            console.error('Booking failed:', error)
            alert(error.response?.data?.detail || 'Booking failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    // Generate next 7 days for date selection
    const getNextDays = (count = 7) => {
        const days = []
        for (let i = 0; i < count; i++) {
            const date = new Date()
            date.setDate(date.getDate() + i)
            days.push(date.toISOString().split('T')[0])
        }
        return days
    }

    return (
        <div className="section-container max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-temple-maroon mb-2">
                    Book Consultation
                </h1>
                <p className="text-xl text-gray-600 tamil-text">
                    ஆலோசனை முன்பதிவு
                </p>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-8">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= s ? 'bg-temple-gold text-white' : 'bg-gray-300 text-gray-600'
                            }`}>
                            {step > s ? <Check className="w-5 h-5" /> : s}
                        </div>
                        {s < 3 && (
                            <div className={`w-20 h-1 ${step > s ? 'bg-temple-gold' : 'bg-gray-300'
                                }`} />
                        )}
                    </div>
                ))}
            </div>

            <div className="temple-card p-8">
                {/* Step 1: Select Type */}
                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h2 className="text-2xl font-bold text-temple-maroon mb-6">
                            Select Consultation Type
                        </h2>
                        <div className="grid md:grid-cols-3 gap-4 mb-6">
                            {BOOKING_TYPES.map((type) => {
                                const Icon = type.icon
                                return (
                                    <button
                                        key={type.id}
                                        onClick={() => setSelectedType(type)}
                                        className={`p-6 rounded-lg border-2 transition ${selectedType?.id === type.id
                                            ? 'border-temple-gold bg-yellow-50'
                                            : 'border-gray-300 hover:border-temple-gold'
                                            }`}
                                    >
                                        <Icon className="w-12 h-12 mx-auto mb-3 text-temple-maroon" />
                                        <h3 className="font-bold text-lg mb-2">{type.name}</h3>
                                        <p className="text-gray-600 text-sm mb-2">{type.duration} minutes</p>
                                        <p className="text-temple-gold font-bold text-xl">₹{type.price}</p>
                                    </button>
                                )
                            })}
                        </div>
                        <button
                            onClick={() => setStep(2)}
                            disabled={!selectedType}
                            className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Continue
                        </button>
                    </motion.div>
                )}

                {/* Step 2: Select Date & Time */}
                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h2 className="text-2xl font-bold text-temple-maroon mb-6">
                            Select Date & Time
                        </h2>

                        {/* Date Selection */}
                        <div className="mb-6">
                            <label className="block text-gray-700 font-medium mb-3">
                                <Calendar className="inline w-5 h-5 mr-2" />
                                Select Date
                            </label>
                            <div className="grid grid-cols-4 gap-3">
                                {getNextDays().map((date) => (
                                    <button
                                        key={date}
                                        onClick={() => setSelectedDate(date)}
                                        className={`p-3 rounded-lg border-2 transition ${selectedDate === date
                                            ? 'border-temple-gold bg-yellow-50'
                                            : 'border-gray-300 hover:border-temple-gold'
                                            }`}
                                    >
                                        <div className="text-sm font-bold">
                                            {new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
                                        </div>
                                        <div className="text-xs text-gray-600">
                                            {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Time Selection */}
                        {selectedDate && (
                            <div className="mb-6">
                                <label className="block text-gray-700 font-medium mb-3">
                                    <Clock className="inline w-5 h-5 mr-2" />
                                    Select Time
                                </label>
                                <div className="grid grid-cols-4 gap-3 max-h-64 overflow-y-auto">
                                    {availableSlots
                                        .filter(slot => slot.available)
                                        .map((slot) => (
                                            <button
                                                key={slot.time}
                                                onClick={() => setSelectedTime(slot.time)}
                                                className={`p-3 rounded-lg border-2 transition ${selectedTime === slot.time
                                                    ? 'border-temple-gold bg-yellow-50'
                                                    : 'border-gray-300 hover:border-temple-gold'
                                                    }`}
                                            >
                                                {slot.time}
                                            </button>
                                        ))}
                                </div>
                            </div>
                        )}

                        <div className="flex gap-3">
                            <button
                                onClick={() => setStep(1)}
                                className="flex-1 py-3 px-6 bg-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-400 transition"
                            >
                                Back
                            </button>
                            <button
                                onClick={() => setStep(3)}
                                disabled={!selectedDate || !selectedTime}
                                className="flex-1 btn-gold disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Continue
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Step 3: Confirm & Pay */}
                {step === 3 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h2 className="text-2xl font-bold text-temple-maroon mb-6">
                            Confirm Booking
                        </h2>

                        {/* Summary */}
                        <div className="bg-gray-50 rounded-lg p-6 mb-6">
                            <div className="flex items-start mb-4">
                                <User className="w-5 h-5 text-temple-maroon mr-3 mt-1" />
                                <div>
                                    <p className="font-bold">Master Astrologer</p>
                                    <p className="text-sm text-gray-600">15 years experience</p>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm">
                                <p><strong>Type:</strong> {selectedType?.name}</p>
                                <p><strong>Date:</strong> {new Date(selectedDate).toLocaleDateString('en-US', {
                                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                                })}</p>
                                <p><strong>Time:</strong> {selectedTime}</p>
                                <p><strong>Duration:</strong> {selectedType?.duration} minutes</p>
                                <p className="text-xl font-bold text-temple-gold mt-4">
                                    Total: ₹{selectedType?.price}
                                </p>
                            </div>
                        </div>

                        {/* Notes */}
                        <div className="mb-6">
                            <label className="block text-gray-700 font-medium mb-2">
                                Additional Notes (Optional)
                            </label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-temple-gold"
                                rows="3"
                                placeholder="Any specific topics you'd like to discuss..."
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setStep(2)}
                                className="flex-1 py-3 px-6 bg-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-400 transition"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleBooking}
                                disabled={loading}
                                className="flex-1 btn-gold disabled:opacity-50"
                            >
                                {loading ? 'Processing...' : 'Confirm & Pay'}
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    )
}
