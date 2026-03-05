# 🧪 Complete Testing Guide

## Quick Start (2 Steps)

### Step 1: Start Backend
```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY
./start_backend.sh
```

Wait 10 seconds for all services to start.

### Step 2: Start Frontend
```bash
cd /home/naveen/development/nodejs/AI_ASTROLOGY/frontend
npm install  # Only needed first time
npm run dev
```

Visit: **http://localhost:3000**

---

## 🎯 Complete Test Scenarios

### Test 1: User Registration & Login

**Steps:**
1. Go to http://localhost:3000
2. Click "Sign Up" (or go to http://localhost:3000/signup)
3. Fill in:
   - Name: `Test User`
   - Email: `test@example.com`
   - Phone: `+91 9876543210`
   - Password: `test123`
4. Click "Create Account"
5. You should be redirected to dashboard

**Expected Result:** ✅ User created, logged in, dashboard shows

---

### Test 2: View Today's Panchangam

**Steps:**
1. From dashboard, click "Panchangam" or go to http://localhost:3000/panchangam
2. Wait for data to load

**Expected Result:** ✅ Shows:
- Today's date in Tamil
- Tithi (திதி)
- Nakshatra (நட்சத்திரம்)
- Yoga (யோகம்)
- Karana (கரணம்)
- Sunrise/Sunset times
- Auspicious day indicator

---

### Test 3: Generate Horoscope

**Steps:**
1. Go to http://localhost:3000/horoscope
2. Fill in birth details:
   - Name: `Ravi Kumar`
   - Date: `1990-05-15`
   - Time: `10:30`
   - Place: `Chennai`
   - Latitude: `13.0827`
   - Longitude: `80.2707`
3. Click "Generate Horoscope"

**Expected Result:** ✅ Shows:
- Rasi (ராசி) in Tamil
- Nakshatra (நட்சத்திரம்) with Pada
- Lagna (லக்னம்)
- Planetary positions

---

### Test 4: Check Marriage Compatibility

**Steps:**
1. Go to http://localhost:3000/compatibility
2. Fill in Groom details:
   - Name: `Ravi`
   - Nakshatra: `Rohini`
   - Rasi: `Taurus`
3. Fill in Bride details:
   - Name: `Priya`
   - Nakshatra: `Ashwini`
   - Rasi: `Aries`
4. Click "Check Compatibility"

**Expected Result:** ✅ Shows:
- Overall score (X/10)
- Compatibility rating (Excellent/Good/Average/Poor)
- 10 Porutham details with ✓ or ✗
- Recommendations

---

### Test 5: Chat with AI Assistant

**Steps:**
1. Go to http://localhost:3000/chat
2. Select language: தமிழ் (Tamil)
3. Type: `இன்றைய நல்ல நேரம் என்ன?`
4. Click Send (or press Enter)
5. Wait for AI response

**Expected Result:** ✅ 
- Message appears in chat
- AI responds in Tamil within 2-3 seconds
- Response is relevant to astrology

**Try English:**
1. Switch to "English"
2. Type: `What is a good time today?`
3. Get English response

---

### Test 6: API Testing (Advanced)

**Test Auth API:**
```bash
# Register user
curl -X POST "http://localhost:8001/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "api@test.com",
    "password": "test123",
    "profile": {
      "name": "API Test User",
      "phone": "+91 9999999999"
    }
  }'
```

**Test Panchangam API:**
```bash
curl "http://localhost:8002/panchangam/today?latitude=13.0827&longitude=80.2707"
```

**Test AI Chat API:**
```bash
curl -X POST "http://localhost:8003/chat/send" \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "test_user",
    "message": "வணக்கம்!",
    "language": "tamil",
    "platform": "web"
  }'
```

---

## 🐛 Troubleshooting

### Backend won't start

**Check Python:**
```bash
python3 --version  # Should be 3.10+
```

**Install dependencies manually:**
```bash
cd backend/services/auth-service
pip install -r requirements.txt

cd ../astrology-service
pip install -r requirements.txt

cd ../ai-service
pip install -r requirements.txt
```

**Check if ports are in use:**
```bash
lsof -i :8001
lsof -i :8002
lsof -i :8003
```

### Frontend won't start

**Check Node.js:**
```bash
node --version  # Should be 18+
npm --version
```

**Clear and reinstall:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### MongoDB connection fails

**Check .env file:**
```bash
cat .env | grep MONGODB_URI
```

Should show: `mongodb+srv://gacerdell_db_user:...`

**Whitelist IP in MongoDB Atlas:**
1. Go to MongoDB Atlas dashboard
2. Network Access → Add IP Address
3. Add `0.0.0.0/0` (for testing)

### Groq AI not responding

**Check API key:**
```bash
cat .env | grep GROQ_API_KEY
```

**Test directly:**
```bash
python3 test_groq.py
```

### CORS errors in browser

**Check backend logs:**
```bash
tail -f /tmp/ai-service.log
```

**Verify CORS in .env:**
```
CORS_ORIGINS=http://localhost:3000
```

---

## 📊 Success Criteria

✅ **Backend Running:**
- All 3 services accessible at :8001, :8002, :8003
- Swagger docs load at /docs endpoints
- No errors in logs

✅ **Frontend Running:**
- App loads at http://localhost:3000
- No console errors
- Navigation works

✅ **Features Working:**
- Can create account & login
- Dashboard shows data
- Panchangam displays correctly
- Horoscope generates
- Compatibility checker works
- AI chat responds in Tamil/English

---

## 🎉 When Everything Works

You should be able to:
1. ✅ Sign up and login
2. ✅ See today's Panchangam in Tamil
3. ✅ Generate a birth chart
4. ✅ Check marriage compatibility
5. ✅ Chat with AI in Tamil or English
6. ✅ Navigate between all pages smoothly

**Platform is ready for alpha testing!**

---

## 📝 Next Steps After Testing

1. Test on different browsers (Chrome, Firefox, Safari)
2. Test on mobile devices (responsive design)
3. Create test user accounts
4. Generate sample horoscopes
5. Test AI chat with various questions
6. Check performance under load

---

## 🛑 Stopping Services

**Stop backend:**
```bash
./stop_backend.sh
```

**Stop frontend:**
Press `Ctrl+C` in the terminal running `npm run dev`

---

🕉️ **வாழ்க வளமுடன்!** Happy Testing!
