import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { XCircle, ArrowLeft, HelpCircle } from 'lucide-react'

export default function PaymentFailedPage() {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-rose-100 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="temple-card p-8 max-w-md w-full text-center"
            >
                {/* Error Icon */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <XCircle className="w-12 h-12 text-white" />
                </motion.div>

                {/* Error Message */}
                <h1 className="text-3xl font-bold text-red-600 mb-2">
                    Payment Failed
                </h1>
                <p className="text-xl text-red-500 mb-6 tamil-text">
                    பணம் செலுத்தல் தோல்வியடைந்தது
                </p>

                {/* Details */}
                <p className="text-gray-700 mb-6">
                    We couldn't process your payment. This could be due to insufficient funds, incorrect card details, or a network issue.
                </p>

                {/* Common Reasons */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-left">
                    <p className="font-bold text-gray-800 mb-2 flex items-center">
                        <HelpCircle className="w-5 h-5 mr-2" />
                        Common Reasons:
                    </p>
                    <ul className="text-sm text-gray-700 space-y-1 ml-7">
                        <li>• Insufficient balance</li>
                        <li>• Incorrect card details</li>
                        <li>• Card expired</li>
                        <li>• Network timeout</li>
                        <li>• Bank declined transaction</li>
                    </ul>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                    <button
                        onClick={() => navigate('/pricing')}
                        className="btn-gold w-full flex items-center justify-center"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Try Again
                    </button>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="w-full py-3 px-6 bg-white border-2 border-temple-maroon text-temple-maroon rounded-lg font-bold hover:bg-gray-50 transition"
                    >
                        Go to Dashboard
                    </button>
                </div>

                {/* Support */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-700 text-sm mb-2">
                        <strong>Need Help?</strong>
                    </p>
                    <p className="text-gray-600 text-sm">
                        Contact our support team at{' '}
                        <a href="mailto:support@aiastrology.com" className="text-temple-gold hover:underline">
                            support@aiastrology.com
                        </a>
                    </p>
                </div>

                {/* Note */}
                <p className="text-gray-500 text-xs mt-4">
                    Note: No amount has been deducted from your account.
                </p>
            </motion.div>
        </div>
    )
}
