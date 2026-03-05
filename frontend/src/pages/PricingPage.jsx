import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Sparkles, Zap, Crown, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store'
import api from '../services/api'

const PLANS = [
    {
        id: 'free',
        name: 'Free Plan',
        price: 0,
        duration: 'Forever',
        icon: Star,
        color: 'from-gray-400 to-gray-600',
        features: [
            'Daily Panchangam',
            'Basic Horoscope',
            '5 AI Chat Messages/Day',
            'Rasi Palan',
            'Community Support'
        ],
        cta: 'Current Plan',
        popular: false
    },
    {
        id: 'basic',
        name: 'Basic Plan',
        price: 99,
        duration: 'per month',
        icon: Zap,
        color: 'from-blue-400 to-blue-600',
        features: [
            'Everything in Free',
            'Unlimited AI Chat',
            'Detailed Horoscope',
            'Compatibility Reports',
            'Email Support',
            'No Ads'
        ],
        cta: 'Get Started',
        popular: false
    },
    {
        id: 'premium',
        name: 'Premium Plan',
        price: 299,
        duration: 'per month',
        icon: Crown,
        color: 'from-temple-gold to-yellow-600',
        features: [
            'Everything in Basic',
            'Priority AI Responses',
            'Personalized Predictions',
            'Monthly Consultation (15 min)',
            'WhatsApp Support',
            'Advanced Analytics',
            'Custom Reports'
        ],
        cta: 'Go Premium',
        popular: true
    },
    {
        id: 'consultation',
        name: 'Consultation',
        price: 499,
        duration: 'per session',
        icon: Sparkles,
        color: 'from-purple-400 to-purple-600',
        features: [
            '30-minute Video Call',
            'Personalized Guidance',
            'Written Report',
            'Follow-up Support',
            'Remedies & Solutions',
            'Lifetime Access to Report'
        ],
        cta: 'Book Now',
        popular: false
    }
]

export default function PricingPage() {
    const navigate = useNavigate()
    const { isAuthenticated, user } = useAuthStore()
    const [loading, setLoading] = useState(false)
    const [selectedPlan, setSelectedPlan] = useState(null)

    const handleSelectPlan = async (plan) => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: '/pricing', plan: plan.id } })
            return
        }

        if (plan.id === 'free') {
            return // Already on free plan
        }

        setLoading(true)
        setSelectedPlan(plan.id)

        try {
            // Create order
            const response = await api.payment.createOrder({
                user_id: user.id,
                amount: plan.price * 100, // Convert to paise
                plan_type: plan.id,
                currency: 'INR'
            })

            // Initialize Razorpay
            const options = {
                key: response.data.key_id,
                amount: response.data.amount,
                currency: response.data.currency,
                order_id: response.data.order_id,
                name: 'AI Jothidam',
                description: `${plan.name} Subscription`,
                image: '/logo.png',
                handler: async function (razorpayResponse) {
                    // Verify payment
                    try {
                        await api.payment.verifyPayment({
                            order_id: razorpayResponse.razorpay_order_id,
                            payment_id: razorpayResponse.razorpay_payment_id,
                            signature: razorpayResponse.razorpay_signature,
                            user_id: user.id
                        })

                        // Success
                        navigate('/payment-success', {
                            state: {
                                plan: plan.name,
                                amount: plan.price
                            }
                        })
                    } catch (error) {
                        console.error('Payment verification failed:', error)
                        navigate('/payment-failed')
                    }
                },
                prefill: {
                    name: user.name,
                    email: user.email,
                    contact: user.phone || ''
                },
                theme: {
                    color: '#800020'
                }
            }

            const razorpay = new window.Razorpay(options)
            razorpay.open()
        } catch (error) {
            console.error('Order creation failed:', error)
            alert('Failed to create order. Please try again.')
        } finally {
            setLoading(false)
            setSelectedPlan(null)
        }
    }

    return (
        <div className="section-container max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-temple-maroon mb-2">
                    Choose Your Plan
                </h1>
                <p className="text-xl text-gray-600 tamil-text">
                    உங்கள் திட்டத்தை தேர்வு செய்யுங்கள்
                </p>
                <p className="text-gray-500 mt-2">
                    Select the perfect plan for your astrology journey
                </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {PLANS.map((plan, index) => {
                    const Icon = plan.icon
                    return (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative temple-card p-6 ${plan.popular ? 'ring-2 ring-temple-gold' : ''
                                }`}
                        >
                            {/* Popular Badge */}
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                    <div className="bg-temple-gold text-white px-4 py-1 rounded-full text-sm font-bold">
                                        Most Popular
                                    </div>
                                </div>
                            )}

                            {/* Icon */}
                            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${plan.color} flex items-center justify-center text-white mb-4 mx-auto`}>
                                <Icon className="w-8 h-8" />
                            </div>

                            {/* Plan Name */}
                            <h3 className="text-2xl font-bold text-temple-maroon text-center mb-2">
                                {plan.name}
                            </h3>

                            {/* Price */}
                            <div className="text-center mb-6">
                                <div className="flex items-baseline justify-center">
                                    <span className="text-4xl font-bold text-temple-maroon">
                                        ₹{plan.price}
                                    </span>
                                    {plan.price > 0 && (
                                        <span className="text-gray-500 ml-2">/{plan.duration}</span>
                                    )}
                                </div>
                                {plan.price === 0 && (
                                    <span className="text-gray-500">{plan.duration}</span>
                                )}
                            </div>

                            {/* Features */}
                            <ul className="space-y-3 mb-6">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start">
                                        <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Button */}
                            <button
                                onClick={() => handleSelectPlan(plan)}
                                disabled={loading && selectedPlan === plan.id}
                                className={`w-full py-3 rounded-lg font-bold transition ${plan.popular
                                        ? 'btn-gold'
                                        : plan.id === 'free'
                                            ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                                            : 'bg-temple-maroon text-white hover:bg-red-900'
                                    }`}
                            >
                                {loading && selectedPlan === plan.id ? (
                                    <div className="flex items-center justify-center">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    </div>
                                ) : (
                                    plan.cta
                                )}
                            </button>
                        </motion.div>
                    )
                })}
            </div>

            {/* FAQ Section */}
            <div className="temple-card p-8">
                <h2 className="text-2xl font-bold text-temple-maroon mb-6 text-center">
                    Frequently Asked Questions
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-bold text-gray-800 mb-2">
                            Can I cancel my subscription?
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Yes, you can cancel anytime. Your subscription will remain active until the end of the billing period.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 mb-2">
                            What payment methods do you accept?
                        </h3>
                        <p className="text-gray-600 text-sm">
                            We accept all major credit/debit cards, UPI, net banking, and wallets through Razorpay.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 mb-2">
                            Is my payment information secure?
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Yes, all payments are processed securely through Razorpay with PCI DSS compliance.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 mb-2">
                            Can I upgrade or downgrade my plan?
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Yes, you can change your plan anytime. The changes will be reflected in your next billing cycle.
                        </p>
                    </div>
                </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 text-center">
                <p className="text-gray-500 text-sm mb-4">Trusted by thousands of users</p>
                <div className="flex justify-center items-center gap-8 text-gray-400">
                    <div className="text-2xl">🔒</div>
                    <div className="text-sm">Secure Payment</div>
                    <div className="text-2xl">✓</div>
                    <div className="text-sm">Money Back Guarantee</div>
                    <div className="text-2xl">⚡</div>
                    <div className="text-sm">Instant Activation</div>
                </div>
            </div>
        </div>
    )
}
