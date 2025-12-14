#!/bin/bash

# Deployment script for Next.js CV app on EC2
# Usage: ./deploy.sh

set -e

echo "🚀 Starting deployment..."

# Navigate to project directory
cd /home/ubuntu/cv || exit

# Pull latest changes (if using git)
# git pull origin main

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --production=false

# Build the application
echo "🔨 Building application..."
npm run build

# Restart PM2 process
echo "🔄 Restarting PM2 process..."
pm2 restart ecosystem.config.js || pm2 start ecosystem.config.js

# Save PM2 process list
pm2 save

echo "✅ Deployment complete!"
echo "📊 Check status with: pm2 status"
echo "📝 View logs with: pm2 logs cv-showcase"
