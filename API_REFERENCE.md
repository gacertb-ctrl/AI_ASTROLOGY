# 🕉️ AI Astrology Platform - API Reference

Quick reference for all API endpoints across services.

---

## 🔐 Authentication Service (Port 8001)

### User Registration
```bash
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123",
  "name": "User Name",
  "phone": "+919876543210"
}
```

### User Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123"
}

# Response
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer"
}
```

### Get User Profile
```bash
GET /auth/user/profile
Authorization: Bearer <token>
```

### Update Profile
```bash
PUT /auth/user/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Name",
  "phone": "+919876543210",
  "birth_date": "1990-01-01",
  "birth_time": "10:30",
  "birth_place": "Chennai",
  "latitude": 13.0827,
  "longitude": 80.2707
}
```

---

## ⭐ Astrology Service (Port 8002)

### Today's Panchangam
```bash
GET /panchangam/today?latitude=13.0827&longitude=80.2707

# Response
{
  "date": "2026-02-11",
  "tithi": "சதுர்த்தி",
  "nakshatra": "ரோகிணி",
  "yoga": "வ்யாகாதம்",
  "karana": "பவ",
  "sunrise": "06:32",
  "sunset": "18:15"
}
```

### Generate Horoscope
```bash
POST /horoscope/generate
Content-Type: application/json

{
  "name": "Test User",
  "date": "1990-01-01",
  "time": "10:30",
  "latitude": 13.0827,
  "longitude": 80.2707
}

# Response
{
  "rasi": "Makaram",
  "nakshatra": "Uttarashada",
  "lagna": "Kumbam",
  "planets": {...}
}
```

### Check Compatibility
```bash
POST /compatibility/check
Content-Type: application/json

{
  "groom": {
    "name": "Groom Name",
    "nakshatra": "Rohini",
    "rasi": "Rishabam"
  },
  "bride": {
    "name": "Bride Name",
    "nakshatra": "Ashwini",
    "rasi": "Mesham"
  }
}

# Response
{
  "overall_score": 28,
  "total_possible": 36,
  "compatibility_percentage": 77.78,
  "porutham_details": [...]
}
```

### Get Rasi Palan
```bash
# Daily
GET /predictions/daily/Mesham

# Weekly
GET /predictions/weekly/Mesham

# Monthly
GET /predictions/monthly/Mesham
```

---

## 🤖 AI Service (Port 8003)

### Send Chat Message
```bash
POST /chat/send
Content-Type: application/json

{
  "user_id": "user123",
  "message": "வணக்கம்! இன்றைய நல்ல நேரம் என்ன?",
  "language": "tamil",
  "platform": "web"
}

# Response
{
  "response": "வணக்கம்! இன்றைய நல்ல நேரம்...",
  "conversation_id": "conv_123"
}
```

### Get Chat History
```bash
GET /chat/history/{conversation_id}
```

### Get User Conversations
```bash
GET /chat/conversations/{user_id}
```

---

## 📧 Notification Service (Port 8004)

### Send Welcome Email
```bash
POST /send-welcome-email
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "User Name",
  "language": "tamil"
}
```

### Send Password Reset
```bash
POST /send-password-reset
Content-Type: application/json

{
  "email": "user@example.com",
  "reset_code": "123456",
  "language": "tamil"
}
```

---

## 🧪 Testing Examples

### Test Panchangam (Chennai)
```bash
curl "http://localhost:8002/panchangam/today?latitude=13.0827&longitude=80.2707"
```

### Test Horoscope
```bash
curl -X POST "http://localhost:8002/horoscope/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "date": "1990-01-01",
    "time": "10:30",
    "latitude": 13.0827,
    "longitude": 80.2707
  }'
```

### Test AI Chat
```bash
curl -X POST "http://localhost:8003/chat/send" \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "test",
    "message": "வணக்கம்!",
    "language": "tamil",
    "platform": "web"
  }'
```

---

## 📍 Common Coordinates

**Chennai**: 13.0827, 80.2707  
**Madurai**: 9.9252, 78.1198  
**Coimbatore**: 11.0168, 76.9558  
**Trichy**: 10.7905, 78.7047  
**Salem**: 11.6643, 78.1460  

---

## 🔗 API Documentation

Full interactive documentation available at:
- Auth: http://localhost:8001/docs
- Astrology: http://localhost:8002/docs
- AI: http://localhost:8003/docs
- Notifications: http://localhost:8004/docs

---

**Last Updated**: 2026-02-11  
**Version**: Alpha 0.70
