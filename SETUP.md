# 🚀 AI Astrology Platform - Quick Setup Guide

## ✅ Configuration Complete!

Your platform is now configured with:
- **Groq AI** - Fast, free inference with Mixtral-8x7b model
- **MongoDB Atlas** - Cloud database (already connected)
- **Redis** - Local caching (will start with Docker)

---

## 📦 Installation Steps

### 1. Install Backend Dependencies

```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY

# Install AI service dependencies (includes Groq SDK)
cd backend/services/ai-service
pip install -r requirements.txt

# Install Auth service dependencies
cd ../auth-service
pip install -r requirements.txt

# Install Astrology service dependencies
cd ../astrology-service
pip install -r requirements.txt
```

### 2. Install Frontend Dependencies

```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY/frontend
npm install
```

---

## 🎯 Running the Platform

### Option A: Docker (Recommended)

```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

### Option B: Manual Start (Development)

**Terminal 1 - Auth Service:**
```bash
cd backend/services/auth-service
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

**Terminal 2 - Astrology Service:**
```bash
cd backend/services/astrology-service
uvicorn main:app --host 0.0.0.0 --port 8002 --reload
```

**Terminal 3 - AI Service:**
```bash
cd backend/services/ai-service
uvicorn main:app --host 0.0.0.0 --port 8003 --reload
```

**Terminal 4 - Frontend:**
```bash
cd frontend
npm run dev
```

---

## 🌐 Access Points

Once running, access:

- **Frontend**: http://localhost:3000
- **Auth API Docs**: http://localhost:8001/docs
- **Astrology API Docs**: http://localhost:8002/docs
- **AI Chat API Docs**: http://localhost:8003/docs

---

## 🧪 Test the AI Chatbot

### Using API Docs (Swagger UI)

1. Go to http://localhost:8003/docs
2. Click on `POST /chat/send`
3. Click "Try it out"
4. Use this test payload:

```json
{
  "user_id": "test_user_123",
  "message": "வணக்கம்! இன்றைய பஞ்சாங்கம் என்ன?",
  "language": "tamil",
  "platform": "web"
}
```

5. Click "Execute"

### Using cURL

```bash
curl -X POST "http://localhost:8003/chat/send" \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "test_user_123",
    "message": "வணக்கம்! இன்றைய பஞ்சாங்கம் என்ன?",
    "language": "tamil",
    "platform": "web"
  }'
```

---

## 📊 Test Panchangam API

```bash
curl "http://localhost:8002/panchangam/today?latitude=13.0827&longitude=80.2707"
```

---

## 🔑 Key Features Ready

✅ **Groq AI Integration**
- Fast inference (2-3x faster than GPT-4)
- Free tier available
- Mixtral-8x7b model (excellent for Tamil)

✅ **MongoDB Atlas**
- Cloud-hosted database
- Automatic backups
- Already connected

✅ **Tamil Astrology**
- Panchangam calculator
- Horoscope generator
- 10 Porutham compatibility
- Rasi Palan predictions

✅ **AI Chatbot**
- Tamil + English bilingual
- Context-aware conversations
- WebSocket real-time chat

---

## 🛠️ Troubleshooting

### If MongoDB connection fails:
Check your IP is whitelisted in MongoDB Atlas:
1. Go to MongoDB Atlas dashboard
2. Network Access → Add IP Address
3. Add your current IP or use 0.0.0.0/0 for testing

### If Groq API fails:
- Verify API key in `.env` file
- Check Groq API status: https://console.groq.com
- Rate limits: 30 requests/minute on free tier

### If ports are in use:
```bash
# Check what's using the port
lsof -i :8001
lsof -i :8002
lsof -i :8003
lsof -i :3000

# Kill process if needed
kill -9 <PID>
```

---

## 📝 Next Steps

1. **Test the APIs** using the Swagger docs
2. **Chat with AI** in Tamil or English
3. **Generate a horoscope** for testing
4. **Check Panchangam** for today

---

## 🎨 Frontend Development

The React frontend is ready with:
- Temple-inspired design system
- Tamil typography
- Responsive navigation
- 8 page templates

To complete the frontend, you'll need to:
1. Connect API calls to backend
2. Implement authentication forms
3. Build chat interface
4. Add data visualization

---

**Platform Status**: Backend 50% complete, Frontend 20% complete
**Ready for**: API testing, AI chat testing, Astrology calculations

🕉️ **வாழ்க வளமுடன்!**
