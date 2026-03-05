# 🕉️ AI-Powered South Indian Astrology Platform

> Combining ancient Tamil astrology wisdom with modern AI technology

[![Status](https://img.shields.io/badge/Status-Alpha%20Ready-green)](https
)
[![Status](https://img.shields.io/badge/Status-85%25%20Complete-brightgreen)]()
![Services](https://img.shields.io/badge/Services-8%2F8-success)
![Pages](https://img.shields.io/badge/Pages-16%2F16-success)
![Messaging](https://img.shields.io/badge/Messaging-Telegram%20Live-blue)

## 🌟 Overview

A comprehensive AI-powered astrology platform offering authentic South Indian Vedic astrology services with Tamil language support. Features include daily Panchangam, horoscope generation, marriage compatibility checking, AI-powered chat assistance, and personalized predictions.

## ✨ Features

### 🎯 Core Services (Live)
- ✅ **Daily Panchangam** - Tamil calendar with Tithi, Nakshatra, Yoga, Karana
- ✅ **Horoscope Generation** - Birth chart with Rasi, Nakshatra, planetary positions
- ✅ **Marriage Compatibility** - 10 Porutham analysis for marriage matching
- ✅ **AI Chat Assistant** - Bilingual (Tamil/English) astrology guidance
- ✅ **Rasi Palan** - Daily/weekly/monthly predictions for all zodiac signs
- ✅ **Profile Management** - User settings and birth details
- ✅ **Email Notifications** - Welcome and password reset emails

### 🛠️ Technology Stack

**Backend** (4 Microservices):
- FastAPI (Python 3.10+)
- MongoDB Atlas (Cloud Database)
- Swiss Ephemeris (Astronomical calculations)
- Groq AI (Llama 3.1-8B for chat)
- SMTP (Email notifications)

**Frontend**:
- React 18 + Vite
- Zustand (State management)
- Framer Motion (Animations)
- Tailwind CSS (Styling)
- Axios (API client)

## 🚀 Quick Start

### Prerequisites
```bash
# Required
- Python 3.10+
- Node.js 18+
- MongoDB Atlas account
- Groq API key
```

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd AI_ASTROLOGY
```

2. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your credentials:
# - MONGODB_URI
# - GROQ_API_KEY
# - JWT_SECRET
```

3. **Install dependencies**
```bash
# Backend
cd backend/services/auth-service && pip install -r requirements.txt
cd ../astrology-service && pip install -r requirements.txt
cd ../ai-service && pip install -r requirements.txt
cd ../notification-service && pip install -r requirements.txt

# Frontend
cd frontend && npm install
```

4. **Start services**
```bash
# Start all backend services (one command)
./start_backend.sh

# Start frontend (separate terminal)
cd frontend && npm run dev
```

5. **Access the platform**
- Frontend: http://localhost:3000
- Auth API: http://localhost:8001/docs
- Astrology API: http://localhost:8002/docs
- AI Chat API: http://localhost:8003/docs
- Notifications API: http://localhost:8004/docs

## 📊 Project Status

**Overall Progress**: 70% Complete

### Backend Services (67%)
- ✅ Authentication Service (100%)
- ✅ Astrology Service (100%)
- ✅ AI Conversation Service (100%)
- ✅ Notification Service (80%)
- ⏳ Payment Service (0%)
- ⏳ Admin Service (0%)

### Frontend Pages (90%)
- ✅ Homepage
- ✅ Login & Signup
- ✅ Dashboard
- ✅ Panchangam
- ✅ Horoscope Generator
- ✅ Compatibility Checker
- ✅ AI Chat
- ✅ Rasi Palan
- ✅ Profile Settings
- ⏳ Booking System

## 🧪 Testing

```bash
# Run system test
./test_system.sh

# Test Groq AI
python3 test_groq.py

# Test individual service
curl http://localhost:8002/panchangam/today?latitude=13.0827&longitude=80.2707
```

## 📚 Documentation

- [QUICKSTART.md](QUICKSTART.md) - Quick setup guide
- [TEST_GUIDE.md](TEST_GUIDE.md) - Testing scenarios
- [DEPLOYMENT.md](DEPLOYMENT.md) - Production deployment
- [QUICK_REFERENCE.txt](QUICK_REFERENCE.txt) - Command cheat sheet

## 🎯 Roadmap

### Next Release (v0.75)
- [ ] Payment integration (Razorpay)
- [ ] Admin dashboard
- [ ] Booking system
- [ ] Festival calendar

### Future Features
- [ ] Mobile app (React Native)
- [ ] Telegram bot
- [ ] WhatsApp integration
- [ ] Video consultation

## 🤝 Contributing

This is a private project. For access or collaboration inquiries, please contact the maintainer.

## 📄 License

Proprietary - All rights reserved

## 🙏 Acknowledgments

- Swiss Ephemeris for astronomical calculations
- Groq for AI inference
- Tamil astrology community for traditional knowledge

---

**வாழ்க வளமுடன்!** (May you prosper!)

**Version**: Alpha 0.70 | **Last Updated**: 2026-02-11
