import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, User, LogOut } from 'lucide-react'
import { useAuthStore } from '../store'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const { isAuthenticated, logout } = useAuthStore()

    const handleLogout = () => {
        logout()
        setIsOpen(false)
    }

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <span className="text-2xl">🕉️</span>
                            <span className="text-xl font-bold text-temple-maroon">
                                AI Astrology
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/" className="text-gray-700 hover:text-temple-maroon transition">
                            Home
                        </Link>
                        <Link to="/panchangam" className="text-gray-700 hover:text-temple-maroon transition">
                            <span className="tamil-text">பஞ்சாங்கம்</span>
                        </Link>
                        <Link to="/rasi-palan" className="text-gray-700 hover:text-temple-maroon transition">
                            <span className="tamil-text">ராசி பலன்</span>
                        </Link>
                        <Link to="/festivals" className="text-gray-700 hover:text-temple-maroon transition">
                            <span className="tamil-text">திருவிழாக்கள்</span>
                        </Link>

                        {isAuthenticated && (
                            <>
                                <Link to="/horoscope" className="text-gray-700 hover:text-temple-maroon transition">
                                    <span className="tamil-text">ஜாதகம்</span>
                                </Link>
                                <Link to="/compatibility" className="text-gray-700 hover:text-temple-maroon transition">
                                    <span className="tamil-text">பொருத்தம்</span>
                                </Link>
                                <Link to="/chat" className="text-gray-700 hover:text-temple-maroon transition">
                                    <span className="tamil-text">AI உதவி</span>
                                </Link>
                            </>
                        )}

                        {isAuthenticated ? (
                            <div className="flex items-center space-x-4">
                                <Link to="/dashboard" className="text-gray-700 hover:text-temple-maroon transition">
                                    Dashboard
                                </Link>
                                <Link to="/pricing" className="text-gray-700 hover:text-temple-maroon transition">
                                    Plans
                                </Link>
                                <Link to="/booking" className="btn-gold text-sm">
                                    Book Consultation
                                </Link>
                                <Link to="/profile" className="text-gray-700 hover:text-temple-maroon transition flex items-center">
                                    <User className="w-4 h-4 mr-1" />
                                    Profile
                                </Link>
                                <button onClick={handleLogout} className="btn-maroon flex items-center">
                                    <LogOut className="w-4 h-4 mr-1" />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-gray-700 hover:text-temple-maroon transition">
                                    Login
                                </Link>
                                <Link to="/signup" className="btn-gold">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-temple-maroon"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-200"
                    >
                        <div className="px-4 pt-2 pb-4 space-y-2">
                            <Link
                                to="/"
                                className="block py-2 text-gray-700 hover:text-temple-maroon"
                                onClick={() => setIsOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                to="/panchangam"
                                className="block py-2 text-gray-700 hover:text-temple-maroon tamil-text"
                                onClick={() => setIsOpen(false)}
                            >
                                பஞ்சாங்கம்
                            </Link>
                            <Link
                                to="/rasi-palan"
                                className="block py-2 text-gray-700 hover:text-temple-maroon tamil-text"
                                onClick={() => setIsOpen(false)}
                            >
                                ராசி பலன்
                            </Link>
                            {isAuthenticated && (
                                <>
                                    <Link
                                        to="/horoscope"
                                        className="block py-2 text-gray-700 hover:text-temple-maroon tamil-text"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        ஜாதகம்
                                    </Link>
                                    <Link
                                        to="/compatibility"
                                        className="block py-2 text-gray-700 hover:text-temple-maroon tamil-text"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        பொருத்தம்
                                    </Link>
                                    <Link
                                        to="/chat"
                                        className="block py-2 text-gray-700 hover:text-temple-maroon tamil-text"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        AI உதவி
                                    </Link>
                                </>
                            )}
                            <div className="pt-4 space-y-2">
                                {isAuthenticated ? (
                                    <>
                                        <Link to="/dashboard" className="block btn-gold text-center" onClick={() => setIsOpen(false)}>
                                            Dashboard
                                        </Link>
                                        <Link to="/pricing" className="block py-2 text-gray-700 hover:text-temple-maroon" onClick={() => setIsOpen(false)}>
                                            Plans
                                        </Link>
                                        <Link to="/booking" className="block btn-maroon text-center" onClick={() => setIsOpen(false)}>
                                            Book Consultation
                                        </Link>
                                        <Link to="/profile" className="block btn-maroon text-center" onClick={() => setIsOpen(false)}>
                                            Profile
                                        </Link>
                                        <button onClick={handleLogout} className="block w-full btn-maroon text-center">
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" className="block btn-maroon text-center" onClick={() => setIsOpen(false)}>
                                            Login
                                        </Link>
                                        <Link to="/signup" className="block btn-gold text-center" onClick={() => setIsOpen(false)}>
                                            Sign Up
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
