# 🚀 Quick Start Guide

## Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB Atlas account (already configured)
- Groq API key (already configured)

## 1. Backend Setup

### Install Python Dependencies
```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY

# Auth Service
cd backend/services/auth-service
pip install -r requirements.txt

# Astrology Service  
cd ../astrology-service
pip install -r requirements.txt

# AI Service
cd ../ai-service
pip install -r requirements.txt
```

### Start Backend Services

**Terminal 1 - Auth Service:**
```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY/backend/services/auth-service
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

**Terminal 2 - Astrology Service:**
```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY/backend/services/astrology-service
uvicorn main:app --host 0.0.0.0 --port 8002 --reload
```

**Terminal 3 - AI Service:**
```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY/backend/services/ai-service
uvicorn main:app --host 0.0.0.0 --port 8003 --reload
```

## 2. Frontend Setup

```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY/frontend
npm install
npm run dev
```

## 3. Access the Application

- **Frontend**: http://localhost:3000
- **Auth API**: http://localhost:8001/docs
- **Astrology API**: http://localhost:8002/docs
- **AI Chat API**: http://localhost:8003/docs

## 4. Test Groq AI

```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY
python3 test_groq.py
```

## Features Ready to Test

✅ **User Authentication**
- Signup/Login at http://localhost:3000/signup
- JWT token management
- Profile management

✅ **Panchangam**
- Today's Panchangam at http://localhost:3000/panchangam
- Tamil + English display
- Tithi, Nakshatra, Yoga, Karana

✅ **AI Chat**
- Tamil/English bilingual chat at http://localhost:3000/chat
- Powered by Groq AI (Llama 3.1)
- Real-time responses

✅ **Dashboard**
- Overview at http://localhost:3000/dashboard
- Quick actions
- Today's highlights

## Environment Variables

All configured in `.env`:
- ✅ MongoDB Atlas connection
- ✅ Groq API key
- ✅ JWT secrets
- ✅ Service URLs

## Next Steps

1. Test user registration
2. Chat with AI assistant
3. View Panchangam
4. Generate horoscope (coming soon)
5. Check compatibility (coming soon)

🕉️ **வாழ்க வளமுடன்!**
