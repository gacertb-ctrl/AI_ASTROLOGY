import axios from 'axios'
import { useAuthStore } from '../store'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

// Auth endpoints
const AUTH_BASE = `${API_BASE_URL}/auth`
const ASTROLOGY_BASE = `${API_BASE_URL}`
const AI_BASE = `${API_BASE_URL}`

export const api = {
    // Authentication
    auth: {
        signup: (data) => axios.post(`${AUTH_BASE}/register`, data),
        login: (data) => axios.post(`${AUTH_BASE}/login`, data),
        sendOTP: (data) => axios.post(`${AUTH_BASE}/send-otp`, data),
        verifyOTP: (data) => axios.post(`${AUTH_BASE}/verify-otp`, data),
        refreshToken: (refreshToken) =>
            axios.post(`${AUTH_BASE}/refresh`, { refresh_token: refreshToken }),
        logout: (token) =>
            axios.post(`${AUTH_BASE}/logout`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            }),
    },

    // User management
    user: {
        getProfile: (token) =>
            axios.get(`${AUTH_BASE}/user/profile`, {
                headers: { Authorization: `Bearer ${token}` }
            }),
        updateProfile: (token, data) =>
            axios.put(`${AUTH_BASE}/user/profile`, data, {
                headers: { Authorization: `Bearer ${token}` }
            }),
        changePassword: (token, data) =>
            axios.post(`${AUTH_BASE}/user/change-password`, data, {
                headers: { Authorization: `Bearer ${token}` }
            }),
    },

    // Panchangam
    panchangam: {
        getToday: (latitude, longitude, timezone = 'Asia/Kolkata') =>
            axios.get(`${ASTROLOGY_BASE}/panchangam/today`, {
                params: { latitude, longitude, timezone }
            }),
        calculate: (data) =>
            axios.post(`${ASTROLOGY_BASE}/panchangam/calculate`, data),
        getMonth: (year, month, latitude, longitude) =>
            axios.get(`${ASTROLOGY_BASE}/panchangam/month/${year}/${month}`, {
                params: { latitude, longitude }
            }),
        getAuspiciousDays: (startDate, endDate, latitude, longitude) =>
            axios.get(`${ASTROLOGY_BASE}/panchangam/auspicious-days`, {
                params: { start_date: startDate, end_date: endDate, latitude, longitude }
            }),
    },

    // Horoscope
    horoscope: {
        generate: (data) =>
            axios.post(`${ASTROLOGY_BASE}/horoscope/generate`, data),
        getUser: (userId) =>
            axios.get(`${ASTROLOGY_BASE}/horoscope/user/${userId}`),
        getRasiInfo: (rasiName) =>
            axios.get(`${ASTROLOGY_BASE}/horoscope/rasi/${rasiName}`),
    },

    // Compatibility
    compatibility: {
        check: (data) =>
            axios.post(`${ASTROLOGY_BASE}/compatibility/check`, data),
        getPoruthamInfo: () =>
            axios.get(`${ASTROLOGY_BASE}/compatibility/poruthams`),
    },

    // Predictions (Rasi Palan)
    predictions: {
        getDaily: (rasi, date = null) =>
            axios.get(`${ASTROLOGY_BASE}/predictions/daily/${rasi}`, {
                params: date ? { date } : {}
            }),
        getWeekly: (rasi) =>
            axios.get(`${ASTROLOGY_BASE}/predictions/weekly/${rasi}`),
        getMonthly: (rasi, month = null, year = null) =>
            axios.get(`${ASTROLOGY_BASE}/predictions/monthly/${rasi}`, {
                params: { month, year }
            }),
        getAllDaily: (date = null) =>
            axios.get(`${ASTROLOGY_BASE}/predictions/all-rasis/daily`, {
                params: date ? { date } : {}
            }),
    },

    // AI Chat
    chat: {
        send: (data) =>
            axios.post(`${AI_BASE}/ai/chat`, data),
        getHistory: (conversationId, limit = 50) =>
            axios.get(`${AI_BASE}/ai/chat/history/${conversationId}`, {
                params: { limit }
            }),
        closeConversation: (conversationId) =>
            axios.delete(`${AI_BASE}/ai/chat/conversation/${conversationId}`),
    },

    // Notifications
    notifications: {
        sendEmail: (data) => axios.post(`${API_BASE_URL}/notifications/email`, data), // Using new email endpoint
        sendWelcome: (email, name, language = 'tamil') =>
            axios.post(`${API_BASE_URL}/notifications/email`, {
                to_email: email, template: 'welcome', context: { name, language }
            }),
        sendPasswordReset: (email, name, resetCode, language = 'tamil') =>
            axios.post(`${API_BASE_URL}/notifications/email`, {
                to_email: email, template: 'password_reset', context: { name, reset_code: resetCode, language }
            }),
    },

    // Payment endpoints
    payment: {
        createOrder: (data) => axios.post(`${API_BASE_URL}/payment/create-order`, data),
        verifyPayment: (data) => axios.post(`${API_BASE_URL}/payment/verify-payment`, data),
        getHistory: (userId) => axios.get(`${API_BASE_URL}/payment/payment-history/${userId}`),
        getSubscriptionStatus: (userId) => axios.get(`${API_BASE_URL}/payment/subscription-status/${userId}`),
        getPlans: () => axios.get(`${API_BASE_URL}/payment/plans`),
        refund: (paymentId) => axios.post(`${API_BASE_URL}/payment/refund/${paymentId}`)
    },

    // Booking endpoints
    booking: {
        getAvailableSlots: (date, astrologerId = 'default') =>
            axios.get(`${API_BASE_URL}/booking/slots/available?date=${date}&astrologer_id=${astrologerId}`),
        createBooking: (data) => axios.post(`${API_BASE_URL}/booking/bookings/create`, data),
        getUserBookings: (userId) => axios.get(`${API_BASE_URL}/booking/bookings/user/${userId}`),
        getBooking: (bookingId) => axios.get(`${API_BASE_URL}/booking/bookings/${bookingId}`),
        updateBookingStatus: (bookingId, data) =>
            axios.put(`${API_BASE_URL}/booking/bookings/${bookingId}/status`, data),
        cancelBooking: (bookingId) => axios.delete(`${API_BASE_URL}/booking/bookings/${bookingId}/cancel`),
        getAstrologers: () => axios.get(`${API_BASE_URL}/booking/astrologers`),
        getBookingStats: () => axios.get(`${API_BASE_URL}/booking/stats/bookings`)
    },
}

// Interceptor for adding auth token
axios.interceptors.request.use(
    (config) => {
        const token = useAuthStore.getState().token
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

// Interceptor for handling errors
axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired, redirect to login
            localStorage.removeItem('token')
            localStorage.removeItem('refreshToken')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export default api
