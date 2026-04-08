# Deployment & Production Guide

## 📋 Pre-Deployment Checklist

### Backend

- [ ] **Environment Variables**
  - [ ] Set `NODE_ENV=production`
  - [ ] Use strong JWT_SECRET (generate: `openssl rand -hex 32`)
  - [ ] Update MONGODB_URI (use MongoDB Atlas or production server)
  - [ ] Set production Cloudinary keys

- [ ] **Code Quality**
  - [ ] No console.log() in production code
  - [ ] Error handling for all async operations
  - [ ] Input validation on all endpoints
  - [ ] No hardcoded secrets or credentials

- [ ] **Security**
  - [ ] Enable CORS only for production domain
  - [ ] Use HTTPS for all connections
  - [ ] Implement rate limiting
  - [ ] Add request timeout protection
  - [ ] Sanitize all user inputs

- [ ] **Testing**
  - [ ] Test all API endpoints
  - [ ] Test authentication flows
  - [ ] Test admin-only endpoints
  - [ ] Test error responses

- [ ] **Performance**
  - [ ] Add database indexes
  - [ ] Implement caching (Redis)
  - [ ] Optimize queries
  - [ ] Remove unused packages

- [ ] **Monitoring**
  - [ ] Set up logging service (LogRocket, Sentry)
  - [ ] Monitor error rates
  - [ ] Monitor API response times
  - [ ] Set up alerts

### Frontend

- [ ] **Environment Variables**
  - [ ] Update API_URL to production backend
  - [ ] Set production domain for CORS

- [ ] **Build Optimization**
  - [ ] Run `ng build --configuration production`
  - [ ] Verify bundle size is reasonable
  - [ ] Enable gzip compression
  - [ ] Tree-shake unused code

- [ ] **Code Quality**
  - [ ] Run linting: `ng lint`
  - [ ] No console.log() in production code
  - [ ] Remove debug code
  - [ ] Check TypeScript strict mode

- [ ] **Security**
  - [ ] Sanitize all user inputs (Angular does this automatically)
  - [ ] Use HTTPS
  - [ ] Content Security Policy headers
  - [ ] X-Frame-Options headers

- [ ] **Performance**
  - [ ] Lazy load components
  - [ ] Optimize images (use webp)
  - [ ] Implement caching headers
  - [ ] Use CDN for static assets

- [ ] **Testing**
  - [ ] Test all pages load correctly
  - [ ] Test all routes work
  - [ ] Test on different browsers
  - [ ] Test on mobile devices
  - [ ] Test offline behavior

---

## 🚀 Deployment Steps

### Step 1: Prepare Backend

#### 1.1 Update Configuration

```bash
# In .env (production)
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/library
JWT_SECRET=$(openssl rand -hex 32)
JWT_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=your_production_name
CLOUDINARY_API_KEY=your_production_key
CLOUDINARY_API_SECRET=your_production_secret

# CORS for production
CORS_ORIGIN=https://yourdomain.com
```

#### 1.2 Build Backend

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Verify build
ls -la dist/
```

#### 1.3 Test Production Build

```bash
# Set environment
export NODE_ENV=production

# Start server
npm start

# Test endpoint
curl http://localhost:5000/v1/Book
```

---

### Step 2: Prepare Frontend

#### 2.1 Update Configuration

```bash
# In frontend/src/environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.yourdomain.com/v1',
};
```

#### 2.2 Build Frontend

```bash
cd frontend

# Install dependencies
npm install

# Build optimized
ng build --configuration production

# Verify build
ls -la dist/library/
```

#### 2.3 Test Production Build

```bash
# Serve locally to test
npx http-server dist/library -p 4200
```

---

### Step 3: Deploy Backend

#### Option A: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add MongoDB
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=$(openssl rand -hex 32)
heroku config:set CLOUDINARY_CLOUD_NAME=xxx
heroku config:set CLOUDINARY_API_KEY=xxx
heroku config:set CLOUDINARY_API_SECRET=xxx

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

#### Option B: DigitalOcean (Recommended)

```bash
# 1. Create Droplet (Ubuntu 22.04)
# 2. SSH into server
ssh root@your_ip

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Install MongoDB
sudo apt-get install -y mongodb

# 5. Install Git
sudo apt-get install -y git

# 6. Clone repository
git clone https://github.com/username/library.git
cd library

# 7. Install dependencies
npm install

# 8. Create .env file
nano .env
# Add production environment variables

# 9. Build
npm run build

# 10. Install PM2 (process manager)
sudo npm install -g pm2

# 11. Start with PM2
pm2 start dist/index.js --name "library-api"
pm2 save
pm2 startup

# 12. Setup Nginx as reverse proxy
# (See next section)
```

#### Option C: AWS EC2

Similar to DigitalOcean, but:
- Use EC2 instance instead of Droplet
- Use RDS for MongoDB instead of local
- Use S3 for static frontend
- Use CloudFront for CDN
- Use Route 53 for DNS

---

### Step 4: Deploy Frontend

#### Option A: Vercel (Recommended for Angular)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod

# Configure production domain
# In Vercel dashboard
```

#### Option B: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
cd frontend
ng build --configuration production

# Deploy
netlify deploy --prod --dir=dist/library
```

#### Option C: AWS S3 + CloudFront

```bash
# Build
cd frontend
ng build --configuration production

# Create S3 bucket
aws s3 mb s3://your-domain-name

# Upload files
aws s3 sync dist/library/ s3://your-domain-name/

# Create CloudFront distribution
# (Via AWS Console)
```

---

### Step 5: Setup Nginx Reverse Proxy

```bash
# Install Nginx
sudo apt-get install -y nginx

# Create config file
sudo nano /etc/nginx/sites-available/library

# Add:
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL certificates (use Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # Forward to backend
    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Serve frontend
    location / {
        root /var/www/library;
        try_files $uri $uri/ /index.html;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/library /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

### Step 6: Setup HTTPS with Let's Encrypt

```bash
# Install Certbot
sudo apt-get install -y certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renew
sudo systemctl enable certbot.timer

# Test renewal
sudo certbot renew --dry-run
```

---

## 🔒 Security Hardening

### 1. CORS Configuration

```typescript
// src/index.ts or main app file
app.use(cors({
  origin: process.env.CORS_ORIGIN, // https://yourdomain.com
  credentials: true,
  optionsSuccessStatus: 200
}));
```

### 2. Rate Limiting

```bash
npm install express-rate-limit
```

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 3. Helmet.js (Security Headers)

```bash
npm install helmet
```

```typescript
import helmet from 'helmet';
app.use(helmet());
```

### 4. Environment Variables

```bash
# Never commit .env file
echo ".env" >> .gitignore

# Store securely in:
# - Heroku Config Vars
# - DigitalOcean App Platform
# - AWS Systems Manager Parameter Store
```

---

## 📊 Monitoring & Logging

### 1. LogRocket

```bash
npm install logrocket
```

```typescript
// In frontend main.ts
import LogRocket from 'logrocket';
LogRocket.init('your-project-id');
```

### 2. Sentry (Error Tracking)

```bash
npm install @sentry/node
```

```typescript
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
  tracesSampleRate: 1.0,
});
```

### 3. Server Monitoring

- **CPU/Memory**: Use cloud provider's monitoring
- **Disk Space**: Setup alerts
- **Database**: MongoDB Atlas monitoring
- **Uptime**: Use UptimeRobot or StatusCake

---

## 🧪 Post-Deployment Testing

```bash
# 1. Test backend API
curl https://yourdomain.com/api/Book

# 2. Test frontend loads
curl https://yourdomain.com

# 3. Test authentication
curl -X POST https://yourdomain.com/api/Auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test"}'

# 4. Test protected routes
# Open https://yourdomain.com and test login flow

# 5. Monitor logs
# Check logs for any errors
```

---

## 🚨 Troubleshooting Deployment

### Backend won't start

```bash
# Check logs
pm2 logs library-api

# Check environment variables
pm2 env library-api

# Verify database connection
mongo $MONGODB_URI
```

### Frontend shows blank page

```bash
# Check browser console for errors
# Check if API endpoint is correct
# Check CORS settings
# Clear browser cache
```

### SSL certificate issues

```bash
# Verify certificate
sudo certbot certificates

# Renew manually
sudo certbot renew

# Check Nginx config
sudo nginx -t
```

---

## 📈 Performance Optimization

### Backend

```typescript
// Add caching
import redis from 'redis';
const client = redis.createClient();

// Cache frequently accessed data
app.get('/books', async (req, res) => {
  const cached = await client.get('all_books');
  if (cached) return res.json(JSON.parse(cached));
  
  const books = await Book.find();
  await client.setex('all_books', 3600, JSON.stringify(books)); // 1 hour
  res.json(books);
});
```

### Frontend

```typescript
// Lazy load routes
const routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.ts')
  }
];
```

---

## 📝 Deployment Checklist Summary

**Before Going Live:**
✅ Backend .env configured
✅ Frontend API URL updated
✅ Database backups enabled
✅ SSL certificate installed
✅ CORS configured correctly
✅ Environment variables set
✅ Database indexes created
✅ Monitoring enabled
✅ Logging configured
✅ Tested all endpoints
✅ Team notified of deployment

**Post-Deployment:**
✅ Monitor error rates
✅ Check performance metrics
✅ Test user flows
✅ Verify email notifications
✅ Check database size
✅ Review logs regularly

---

## 🔗 Helpful Resources

- [Heroku Deployment](https://devcenter.heroku.com)
- [DigitalOcean App Platform](https://www.digitalocean.com/products/app-platform)
- [AWS Deployment](https://aws.amazon.com)
- [Nginx Docs](https://nginx.org)
- [Let's Encrypt](https://letsencrypt.org)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---

**Status**: ✅ Ready for Production

Project is production-ready. Follow this guide for safe deployment!
