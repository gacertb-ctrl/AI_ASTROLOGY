# 🕉️ AI Astrology Platform - Contributing Guide

Thank you for your interest in contributing to the AI Astrology Platform!

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- MongoDB Atlas account
- Groq API key
- Razorpay test account (for payment features)

### Setup
```bash
# Clone the repository
git clone <repository-url>
cd AI_ASTROLOGY

# Install backend dependencies
cd backend/services/auth-service && pip install -r requirements.txt
cd ../astrology-service && pip install -r requirements.txt
cd ../ai-service && pip install -r requirements.txt
cd ../notification-service && pip install -r requirements.txt
cd ../payment-service && pip install -r requirements.txt
cd ../admin-service && pip install -r requirements.txt

# Install frontend dependencies
cd ../../../frontend
npm install

# Configure environment
cp .env.example .env
# Edit .env with your credentials

# Start all services
cd ..
./start_all.sh
```

## 📝 Development Guidelines

### Code Style

**Python (Backend)**
- Follow PEP 8 style guide
- Use type hints
- Write docstrings for functions
- Keep functions focused and small

**JavaScript (Frontend)**
- Use ES6+ features
- Follow React best practices
- Use functional components with hooks
- Keep components under 300 lines

### Commit Messages
```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

### Branch Naming
```
feature/feature-name
bugfix/bug-description
hotfix/critical-fix
docs/documentation-update
```

## 🏗️ Architecture

### Backend (Microservices)
- **Auth Service** (8001): User authentication
- **Astrology Service** (8002): Calculations
- **AI Service** (8003): Chat functionality
- **Notification Service** (8004): Emails/SMS
- **Payment Service** (8005): Razorpay integration
- **Admin Service** (8006): Admin dashboard

### Frontend (React)
- Pages: Individual page components
- Components: Reusable UI components
- Services: API client
- Store: Zustand state management

## 🧪 Testing

### Backend Tests
```bash
cd backend/services/<service-name>
pytest tests/
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Integration Tests
```bash
./test_system.sh
```

## 📦 Adding New Features

### Backend Service
1. Create service directory in `backend/services/`
2. Add `main.py` with FastAPI app
3. Add `requirements.txt`
4. Update `start_backend.sh`
5. Add API documentation
6. Write tests

### Frontend Page
1. Create page component in `frontend/src/pages/`
2. Add route in `App.jsx`
3. Update navigation in `Navbar.jsx`
4. Add API calls in `services/api.js`
5. Test responsiveness

## 🐛 Bug Reports

Please include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment details

## 💡 Feature Requests

Please include:
- Description of the feature
- Use case
- Proposed implementation
- Mockups (if applicable)

## 📚 Documentation

- Update README.md for major changes
- Update API_REFERENCE.md for new endpoints
- Add inline comments for complex logic
- Update CHANGELOG.md

## 🔒 Security

- Never commit sensitive data
- Use environment variables
- Follow OWASP guidelines
- Report security issues privately

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

## 🙏 Thank You!

Your contributions help make this platform better for the Tamil astrology community!

🕉️ வாழ்க வளமுடன்!
