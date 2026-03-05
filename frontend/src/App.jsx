import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import PanchangamPage from './pages/PanchangamPage'
import HoroscopePage from './pages/HoroscopePage'
import CompatibilityPage from './pages/CompatibilityPage'
import ChatPage from './pages/ChatPage'
import ProfilePage from './pages/ProfilePage'
import RasiPalanPage from './pages/RasiPalanPage'
import PricingPage from './pages/PricingPage'
import PaymentSuccessPage from './pages/PaymentSuccessPage'
import PaymentFailedPage from './pages/PaymentFailedPage'
import AdminLoginPage from './pages/AdminLoginPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import BookingPage from './pages/BookingPage'
import BookingSuccessPage from './pages/BookingSuccessPage'
import FestivalCalendarPage from './pages/FestivalCalendarPage'

function App() {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

    return (
        <div className="min-h-screen bg-temple-cream">
            <Navbar />
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/panchangam" element={<PanchangamPage />} />
                <Route path="/rasi-palan" element={<RasiPalanPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/payment-success" element={<PaymentSuccessPage />} />
                <Route path="/payment-failed" element={<PaymentFailedPage />} />
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/booking-success" element={<BookingSuccessPage />} />
                <Route path="/festivals" element={<FestivalCalendarPage />} />

                {/* Protected Routes */}
                <Route
                    path="/dashboard"
                    element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" />}
                />
                <Route
                    path="/horoscope"
                    element={isAuthenticated ? <HoroscopePage /> : <Navigate to="/login" />}
                />
                <Route
                    path="/compatibility"
                    element={isAuthenticated ? <CompatibilityPage /> : <Navigate to="/login" />}
                />
                <Route
                    path="/chat"
                    element={isAuthenticated ? <ChatPage /> : <Navigate to="/login" />}
                />
                <Route
                    path="/profile"
                    element={isAuthenticated ? <ProfilePage /> : <Navigate to="/login" />}
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </div>
    )
}

export default App
