import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Loader, Bot, User as UserIcon } from 'lucide-react'
import { useChatStore, useAuthStore } from '../store'
import api from '../services/api'

export default function ChatPage() {
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const [language, setLanguage] = useState('tamil')
    const messagesEndRef = useRef(null)

    const { messages, addMessage, setMessages, activeConversationId, setActiveConversation } = useChatStore()
    const { user } = useAuthStore()

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const handleSend = async () => {
        if (!message.trim() || loading) return

        const userMessage = {
            role: 'user',
            content: message,
            timestamp: new Date().toISOString(),
        }

        // Add user message to UI
        addMessage(userMessage)
        setMessage('')
        setLoading(true)

        try {
            const response = await api.chat.send({
                user_id: user?.id || 'guest_user',
                message: message,
                language: language,
                platform: 'web',
                conversation_id: activeConversationId,
            })

            // Update conversation ID if new
            const responseData = response.data.data || response.data;
            if (!activeConversationId && responseData.conversation_id) {
                setActiveConversation(responseData.conversation_id)
            }

            // Add AI response
            const aiMessage = {
                role: 'assistant',
                content: responseData.reply || responseData.response || '',
                timestamp: new Date().toISOString(),
            }
            addMessage(aiMessage)
        } catch (error) {
            console.error('Chat error:', error)
            const errorMessage = {
                role: 'assistant',
                content: 'மன்னிக்கவும், ஏதோ பிழை ஏற்பட்டுள்ளது. மீண்டும் முயற்சிக்கவும்.',
                timestamp: new Date().toISOString(),
            }
            addMessage(errorMessage)
        } finally {
            setLoading(false)
        }
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    return (
        <div className="section-container max-w-4xl mx-auto">
            {/* Header */}
            <div className="temple-card p-6 mb-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-temple-gold to-temple-maroon rounded-full flex items-center justify-center mr-4">
                            <Bot className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-temple-maroon tamil-text">
                                ஜோதிட AI உதவியாளர்
                            </h1>
                            <p className="text-sm text-gray-600">AI Astrology Assistant</p>
                        </div>
                    </div>

                    {/* Language Toggle */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setLanguage('tamil')}
                            className={`px-4 py-2 rounded-lg transition ${language === 'tamil'
                                ? 'bg-temple-gold text-temple-maroon font-semibold'
                                : 'bg-gray-100 text-gray-600'
                                }`}
                        >
                            தமிழ்
                        </button>
                        <button
                            onClick={() => setLanguage('english')}
                            className={`px-4 py-2 rounded-lg transition ${language === 'english'
                                ? 'bg-temple-gold text-temple-maroon font-semibold'
                                : 'bg-gray-100 text-gray-600'
                                }`}
                        >
                            English
                        </button>
                    </div>
                </div>
            </div>

            {/* Chat Messages */}
            <div className="temple-card p-6 mb-6 h-[500px] overflow-y-auto">
                {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                        <Bot className="w-16 h-16 text-temple-gold mb-4" />
                        <h3 className="text-xl font-bold text-temple-maroon mb-2 tamil-text">
                            வணக்கம்!
                        </h3>
                        <p className="text-gray-600 max-w-md">
                            {language === 'tamil'
                                ? 'நான் உங்கள் ஜோதிட உதவியாளர். உங்களுக்கு எப்படி உதவ முடியும்?'
                                : "I'm your astrology assistant. How can I help you today?"}
                        </p>
                        <div className="mt-6 grid grid-cols-2 gap-3 max-w-lg">
                            <SuggestionChip
                                text={language === 'tamil' ? 'இன்றைய பஞ்சாங்கம்' : "Today's Panchangam"}
                                onClick={() => setMessage(language === 'tamil' ? 'இன்றைய பஞ்சாங்கம் என்ன?' : "What's today's Panchangam?")}
                            />
                            <SuggestionChip
                                text={language === 'tamil' ? 'என் ராசி பலன்' : 'My Rasi Palan'}
                                onClick={() => setMessage(language === 'tamil' ? 'என் ராசி பலன் சொல்லுங்கள்' : 'Tell me my Rasi Palan')}
                            />
                            <SuggestionChip
                                text={language === 'tamil' ? 'சுப நாள்' : 'Auspicious Day'}
                                onClick={() => setMessage(language === 'tamil' ? 'சுப நாள் எது?' : 'Which is an auspicious day?')}
                            />
                            <SuggestionChip
                                text={language === 'tamil' ? 'திருமண பொருத்தம்' : 'Compatibility'}
                                onClick={() => setMessage(language === 'tamil' ? 'திருமண பொருத்தம் பார்க்க' : 'Check marriage compatibility')}
                            />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <AnimatePresence>
                            {messages.map((msg, index) => (
                                <ChatMessage key={index} message={msg} />
                            ))}
                        </AnimatePresence>
                        {loading && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-start"
                            >
                                <div className="w-8 h-8 bg-temple-gold rounded-full flex items-center justify-center mr-3">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div className="bg-gray-100 rounded-lg p-4">
                                    <Loader className="w-5 h-5 text-temple-maroon animate-spin" />
                                </div>
                            </motion.div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="temple-card p-4">
                <div className="flex gap-3">
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={
                            language === 'tamil'
                                ? 'உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யுங்கள்...'
                                : 'Type your question here...'
                        }
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-temple-gold focus:border-transparent resize-none tamil-text"
                        rows="2"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!message.trim() || loading}
                        className="btn-gold px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    )
}

function ChatMessage({ message }) {
    const isUser = message.role === 'user'

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
        >
            {!isUser && (
                <div className="w-8 h-8 bg-temple-gold rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                </div>
            )}
            <div
                className={`max-w-[70%] rounded-lg p-4 ${isUser
                    ? 'bg-gradient-to-r from-temple-maroon to-red-800 text-white'
                    : 'bg-gray-100 text-gray-800'
                    }`}
            >
                <p className="whitespace-pre-wrap tamil-text">{message.content}</p>
                <p className="text-xs mt-2 opacity-70">
                    {new Date(message.timestamp).toLocaleTimeString()}
                </p>
            </div>
            {isUser && (
                <div className="w-8 h-8 bg-temple-maroon rounded-full flex items-center justify-center ml-3 flex-shrink-0">
                    <UserIcon className="w-5 h-5 text-white" />
                </div>
            )}
        </motion.div>
    )
}

function SuggestionChip({ text, onClick }) {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className="px-4 py-2 bg-temple-cream border-2 border-temple-gold rounded-lg text-temple-maroon hover:bg-temple-gold transition text-sm font-medium tamil-text"
        >
            {text}
        </motion.button>
    )
}
