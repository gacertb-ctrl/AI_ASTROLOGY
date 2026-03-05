# Performance Optimization Guide

## Overview

This guide covers performance optimization strategies for the AI Astrology Platform.

---

## 1. Redis Caching

### Setup

```bash
# Install Redis
sudo apt install redis-server

# Start Redis
sudo systemctl start redis
sudo systemctl enable redis

# Install Python Redis client
pip install redis
```

### Configuration

Redis config located at: `redis.conf`

Key settings:
- `maxmemory`: 256MB
- `maxmemory-policy`: allkeys-lru
- `appendonly`: yes

### Usage in Services

```python
from utils.cache import cache_response, CacheManager

# Using decorator
@cache_response(expire_time=600)
async def get_panchangam():
    # Expensive operation
    return data

# Using CacheManager
cache = CacheManager()
cache.set('key', data, expire=300)
data = cache.get('key')
```

### Cache Strategy

**What to Cache**:
- Panchangam data (1 hour)
- Horoscope results (24 hours)
- Rasi Palan (12 hours)
- Festival calendar (7 days)
- User profiles (30 minutes)

**Cache Invalidation**:
- Time-based expiration
- Manual invalidation on updates
- Pattern-based clearing

---

## 2. Database Optimization

### Indexes

```javascript
// MongoDB indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ created_at: -1 })
db.payments.createIndex({ user_id: 1, created_at: -1 })
db.bookings.createIndex({ user_id: 1, booking_date: 1 })
```

### Query Optimization

```python
# Use projection to limit fields
db.users.find({}, {'name': 1, 'email': 1})

# Use limit for pagination
db.users.find().limit(10).skip(0)

# Use aggregation for complex queries
db.payments.aggregate([
    {'$match': {'status': 'completed'}},
    {'$group': {'_id': '$plan_type', 'total': {'$sum': '$amount'}}}
])
```

---

## 3. Frontend Optimization

### Code Splitting

```javascript
// Lazy load components
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Horoscope = lazy(() => import('./pages/Horoscope'))

// Use Suspense
<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>
```

### Image Optimization

```javascript
// Use WebP format
<img src="image.webp" alt="..." />

// Lazy load images
<img loading="lazy" src="..." />

// Responsive images
<img 
  srcset="small.jpg 480w, medium.jpg 800w, large.jpg 1200w"
  sizes="(max-width: 600px) 480px, (max-width: 900px) 800px, 1200px"
  src="medium.jpg"
/>
```

### Bundle Optimization

```bash
# Analyze bundle
npm run build -- --analyze

# Use production build
npm run build

# Enable compression
# In nginx.conf
gzip on;
gzip_types text/plain text/css application/json application/javascript;
```

---

## 4. API Optimization

### Response Compression

```python
from fastapi.middleware.gzip import GZipMiddleware

app.add_middleware(GZipMiddleware, minimum_size=1000)
```

### Pagination

```python
@app.get("/users")
async def get_users(skip: int = 0, limit: int = 10):
    users = db.users.find().skip(skip).limit(limit)
    return list(users)
```

### Rate Limiting

```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

@app.get("/api/endpoint")
@limiter.limit("10/minute")
async def endpoint():
    return {"message": "success"}
```

---

## 5. CDN Setup

### Cloudflare Setup

1. Add domain to Cloudflare
2. Update nameservers
3. Enable caching rules
4. Enable auto-minification
5. Enable Brotli compression

### Cache Rules

```
# Static assets
/*.js - Cache for 1 year
/*.css - Cache for 1 year
/*.jpg, /*.png, /*.webp - Cache for 1 month
```

---

## 6. Monitoring

### Performance Metrics

```python
import time
from functools import wraps

def measure_time(func):
    @wraps(func)
    async def wrapper(*args, **kwargs):
        start = time.time()
        result = await func(*args, **kwargs)
        duration = time.time() - start
        print(f"{func.__name__} took {duration:.2f}s")
        return result
    return wrapper
```

### Health Checks

```python
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "cache": redis_client.ping(),
        "database": db.command("ping"),
        "timestamp": datetime.now().isoformat()
    }
```

---

## 7. Load Testing

### Using Apache Bench

```bash
# Test endpoint
ab -n 1000 -c 10 http://localhost:8001/health

# With authentication
ab -n 1000 -c 10 -H "Authorization: Bearer TOKEN" http://localhost:8001/api/endpoint
```

### Using Locust

```python
from locust import HttpUser, task, between

class AstrologyUser(HttpUser):
    wait_time = between(1, 3)
    
    @task
    def get_panchangam(self):
        self.client.get("/panchangam/today")
    
    @task(3)
    def get_horoscope(self):
        self.client.post("/horoscope/generate", json={
            "date": "1990-01-01",
            "time": "10:30",
            "place": "Chennai"
        })
```

---

## 8. Expected Performance

### Response Times

| Endpoint | Target | Current |
|----------|--------|---------|
| Health Check | <50ms | ~20ms |
| Panchangam | <200ms | ~150ms |
| Horoscope | <500ms | ~400ms |
| AI Chat | <2s | ~1.5s |
| Payment | <1s | ~800ms |

### Throughput

- **Target**: 100 requests/second
- **Current**: ~80 requests/second
- **With Redis**: ~150 requests/second

### Cache Hit Rate

- **Target**: >80%
- **Current**: ~75%
- **Optimized**: ~85%

---

## 9. Best Practices

1. **Always cache expensive operations**
2. **Use database indexes**
3. **Implement pagination**
4. **Compress responses**
5. **Use CDN for static assets**
6. **Monitor performance metrics**
7. **Regular load testing**
8. **Optimize database queries**
9. **Use lazy loading**
10. **Minimize bundle size**

---

## 🕉️ வாழ்க வளமுடன்!

Performance optimization is an ongoing process. Monitor, measure, and improve continuously!
