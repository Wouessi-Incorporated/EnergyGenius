# Deployment Guide - EnergyGenius Africa

This guide covers deployment options for the EnergyGenius Africa platform.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Deployment Options](#deployment-options)
4. [Post-Deployment](#post-deployment)

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Git (for version control)
- Domain name (for production)

## Environment Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd EnergyGenius
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your production values:

```env
NEXT_PUBLIC_SITE_URL=https://energygenius.africa
PAYFAST_MERCHANT_ID=your_actual_merchant_id
PAYFAST_MERCHANT_KEY=your_actual_merchant_key
PAYFAST_PASSPHRASE=your_secure_passphrase
NEXT_PUBLIC_WHATSAPP_NUMBER=+27XXXXXXXXX
```

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Set Environment Variables** in Vercel Dashboard:
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`

4. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

### Option 2: Docker

1. **Create Dockerfile**:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

2. **Build and Run**:
   ```bash
   docker build -t energygenius-africa .
   docker run -p 3000:3000 energygenius-africa
   ```

### Option 3: Traditional VPS (Ubuntu/Debian)

1. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Install PM2**:
   ```bash
   sudo npm install -g pm2
   ```

3. **Build the Application**:
   ```bash
   npm install
   npm run build
   ```

4. **Start with PM2**:
   ```bash
   pm2 start npm --name "energygenius" -- start
   pm2 save
   pm2 startup
   ```

5. **Setup Nginx Reverse Proxy**:

```nginx
server {
    listen 80;
    server_name energygenius.africa www.energygenius.africa;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

6. **Setup SSL with Let's Encrypt**:
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d energygenius.africa -d www.energygenius.africa
   ```

## Post-Deployment

### 1. Verify Deployment

- [ ] Homepage loads correctly
- [ ] Both `/en` and `/fr` routes work
- [ ] WhatsApp chat widget functions
- [ ] All images and assets load
- [ ] Forms submit correctly
- [ ] SSL certificate is valid

### 2. Performance Optimization

- Enable caching headers
- Configure CDN (if using)
- Monitor with Google Analytics
- Set up error tracking (Sentry)

### 3. Monitoring

Set up monitoring for:
- Uptime monitoring
- Performance metrics
- Error tracking
- User analytics

### 4. Backup Strategy

- Regular database backups (if applicable)
- Code repository backups
- Asset backups

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Port Already in Use

```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Environment Variables Not Loading

- Ensure `.env.local` exists
- Restart the development server
- Check variable names match exactly

## Support

For deployment issues, contact: support@energygenius.africa
