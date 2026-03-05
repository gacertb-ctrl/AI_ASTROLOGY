# Production Deployment Guide

## Server Requirements

### Minimum Specifications
- **CPU**: 2 cores
- **RAM**: 4GB
- **Storage**: 20GB SSD
- **OS**: Ubuntu 20.04 LTS or later
- **Network**: Static IP with open ports 80, 443

### Recommended Specifications
- **CPU**: 4 cores
- **RAM**: 8GB
- **Storage**: 50GB SSD
- **OS**: Ubuntu 22.04 LTS
- **Network**: Static IP with firewall

---

## Pre-Deployment Checklist

### 1. Domain Setup
- [ ] Purchase domain name
- [ ] Configure DNS A records
- [ ] Configure DNS CNAME records (www)
- [ ] Wait for DNS propagation (24-48 hours)

### 2. Server Setup
- [ ] Provision VPS (DigitalOcean, AWS, Linode, etc.)
- [ ] SSH access configured
- [ ] Firewall rules set up
- [ ] Swap space configured (if RAM < 8GB)

### 3. Environment Preparation
- [ ] All environment variables documented
- [ ] API keys secured
- [ ] Database credentials ready
- [ ] Email SMTP configured

---

## Deployment Steps

### Step 1: Server Initial Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install essential packages
sudo apt install -y git curl wget build-essential

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Python 3.9+
sudo apt install -y python3 python3-pip python3-venv

# Install Nginx
sudo apt install -y nginx

# Install Certbot for SSL
sudo apt install -y certbot python3-certbot-nginx

# Install PM2 for process management
sudo npm install -g pm2
```

### Step 2: Clone Repository

```bash
# Create app directory
sudo mkdir -p /var/www/aiastrology
sudo chown $USER:$USER /var/www/aiastrology

# Clone repository
cd /var/www/aiastrology
git clone <your-repo-url> .

# Or upload files via SCP
scp -r /local/path user@server:/var/www/aiastrology
```

### Step 3: Backend Setup

```bash
cd /var/www/aiastrology/backend

# Create virtual environments for each service
for service in auth-service astrology-service ai-service notification-service payment-service admin-service booking-service invoice-service; do
    cd services/$service
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
    deactivate
    cd ../..
done
```

### Step 4: Frontend Setup

```bash
cd /var/www/aiastrology/frontend

# Install dependencies
npm install

# Build for production
npm run build

# Output will be in dist/ directory
```

### Step 5: Environment Variables

```bash
# Create .env file
cd /var/www/aiastrology
nano .env

# Add all environment variables
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-secret-key
GROQ_API_KEY=your-groq-key
RAZORPAY_KEY_ID=your-razorpay-key
RAZORPAY_KEY_SECRET=your-razorpay-secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASSWORD=your-password
```

### Step 6: PM2 Process Management

```bash
# Create PM2 ecosystem file
cd /var/www/aiastrology
nano ecosystem.config.js
```

```javascript
module.exports = {
  apps: [
    {
      name: 'auth-service',
      script: 'venv/bin/python',
      args: 'main.py',
      cwd: '/var/www/aiastrology/backend/services/auth-service',
      env: { PORT: 8001 }
    },
    {
      name: 'astrology-service',
      script: 'venv/bin/python',
      args: 'main.py',
      cwd: '/var/www/aiastrology/backend/services/astrology-service',
      env: { PORT: 8002 }
    },
    {
      name: 'ai-service',
      script: 'venv/bin/python',
      args: 'main.py',
      cwd: '/var/www/aiastrology/backend/services/ai-service',
      env: { PORT: 8003 }
    },
    {
      name: 'notification-service',
      script: 'venv/bin/python',
      args: 'main.py',
      cwd: '/var/www/aiastrology/backend/services/notification-service',
      env: { PORT: 8004 }
    },
    {
      name: 'payment-service',
      script: 'venv/bin/python',
      args: 'main.py',
      cwd: '/var/www/aiastrology/backend/services/payment-service',
      env: { PORT: 8005 }
    },
    {
      name: 'admin-service',
      script: 'venv/bin/python',
      args: 'main.py',
      cwd: '/var/www/aiastrology/backend/services/admin-service',
      env: { PORT: 8006 }
    },
    {
      name: 'booking-service',
      script: 'venv/bin/python',
      args: 'main.py',
      cwd: '/var/www/aiastrology/backend/services/booking-service',
      env: { PORT: 8007 }
    },
    {
      name: 'invoice-service',
      script: 'venv/bin/python',
      args: 'main.py',
      cwd: '/var/www/aiastrology/backend/services/invoice-service',
      env: { PORT: 8008 }
    }
  ]
}
```

```bash
# Start all services
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

### Step 7: Nginx Configuration

```bash
# Create Nginx config
sudo nano /etc/nginx/sites-available/aiastrology
```

```nginx
# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:8001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/aiastrology/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/aiastrology /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

### Step 8: SSL Certificate

```bash
# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com -d api.yourdomain.com

# Auto-renewal is configured automatically
# Test renewal
sudo certbot renew --dry-run
```

---

## Post-Deployment

### Monitoring

```bash
# View PM2 logs
pm2 logs

# View specific service
pm2 logs auth-service

# Monitor resources
pm2 monit
```

### Backups

```bash
# Create backup script
nano /var/www/aiastrology/backup.sh
```

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/aiastrology"

mkdir -p $BACKUP_DIR

# Backup application
tar -czf $BACKUP_DIR/app_$DATE.tar.gz /var/www/aiastrology

# Backup database (if using local MongoDB)
# mongodump --out $BACKUP_DIR/db_$DATE

# Keep only last 7 days
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete

echo "Backup completed: $DATE"
```

```bash
# Make executable
chmod +x /var/www/aiastrology/backup.sh

# Add to crontab (daily at 2 AM)
crontab -e
0 2 * * * /var/www/aiastrology/backup.sh
```

---

## Security Hardening

### Firewall

```bash
# Enable UFW
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### Fail2Ban

```bash
# Install Fail2Ban
sudo apt install -y fail2ban

# Configure
sudo cp /etc/fail2ban/jail.conf /etc/fail2ban/jail.local
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

---

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd /var/www/aiastrology
            git pull origin main
            cd frontend && npm install && npm run build
            pm2 restart all
```

---

## Troubleshooting

### Services not starting
```bash
pm2 logs <service-name>
```

### Nginx errors
```bash
sudo nginx -t
sudo tail -f /var/log/nginx/error.log
```

### SSL issues
```bash
sudo certbot certificates
sudo certbot renew --force-renewal
```

---

## 🕉️ வாழ்க வளமுடன்!

Your platform is now live and production-ready!
