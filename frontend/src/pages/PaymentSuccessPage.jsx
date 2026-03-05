import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'

export default function PaymentSuccessPage() {
    const navigate = useNavigate()
    const location = useLocation()
    const { plan, amount } = location.state || {}

    useEffect(() => {
        // Confetti effect (optional)
        // You can add a confetti library here
    }, [])

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="temple-card p-8 max-w-md w-full text-center"
            >
                {/* Success Icon */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <CheckCircle className="w-12 h-12 text-white" />
                </motion.div>

                {/* Success Message */}
                <h1 className="text-3xl font-bold text-temple-maroon mb-2">
                    Payment Successful!
                </h1>
                <p className="text-xl text-green-600 mb-6 tamil-text">
                    பணம் செலுத்தல் வெற்றிகரமாக முடிந்தது!
                </p>

                {/* Details */}
                {plan && amount && (
                    <div className="bg-gray-50 rounded-lg p-4 mb-6">
                        <p className="text-gray-600 text-sm mb-2">Subscription Plan</p>
                        <p className="text-xl font-bold text-temple-maroon mb-3">{plan}</p>
                        <p className="text-gray-600 text-sm mb-1">Amount Paid</p>
                        <p className="text-2xl font-bold text-green-600">₹{amount}</p>
                    </div>
                )}

                {/* Message */}
                <p className="text-gray-700 mb-6">
                    Thank you for your subscription! Your account has been upgraded and all premium features are now available.
                </p>

                {/* Confirmation Email */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-blue-800">
                        📧 A confirmation email has been sent to your registered email address.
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
                        onClick={() => navigate('/profile')}
                        className="w-full py-3 px-6 bg-white border-2 border-temple-maroon text-temple-maroon rounded-lg font-bold hover:bg-gray-50 transition"
                    >
                        View Subscription Details
                    </button>
                </div>

                {/* Support */}
                <p className="text-gray-500 text-sm mt-6">
                    Need help? Contact us at support@aiastrology.com
                </p>
            </motion.div>
        </div>
    )
}
