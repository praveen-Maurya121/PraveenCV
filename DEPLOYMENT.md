# EC2 Deployment Guide

This guide walks you through deploying your Next.js CV application on an AWS EC2 instance.

## Prerequisites

- AWS EC2 instance running Ubuntu (22.04 LTS recommended)
- Domain name (optional, for SSL)
- SSH access to your EC2 instance
- Git repository (recommended for easy updates)

## Step 1: Initial EC2 Setup

### 1.1 Connect to your EC2 instance

```bash
ssh -i your-key.pem ubuntu@your-ec2-ip
```

### 1.2 Update system packages

```bash
sudo apt update && sudo apt upgrade -y
```

### 1.3 Install Node.js (LTS version)

```bash
# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

### 1.4 Install PM2 (Process Manager)

```bash
sudo npm install -g pm2

# Setup PM2 to start on boot
pm2 startup
# Follow the instructions it provides (usually run the sudo command it outputs)
```

### 1.5 Install Nginx

```bash
sudo apt install nginx -y
sudo systemctl start nginx
sudo systemctl enable nginx
```

## Step 2: Deploy Application

### 2.1 Clone/Copy your project

**Option A: Using Git (Recommended)**
```bash
cd /home/ubuntu
git clone https://github.com/your-username/your-repo.git cv
cd cv
```

**Option B: Using SCP (from your local machine)**
```bash
# From your local machine
scp -i your-key.pem -r /path/to/cv ubuntu@your-ec2-ip:/home/ubuntu/
```

### 2.2 Install dependencies and build

```bash
cd /home/ubuntu/cv
npm install
npm run build
```

### 2.3 Make deploy script executable

```bash
chmod +x deploy.sh
```

### 2.4 Start application with PM2

```bash
pm2 start ecosystem.config.js
pm2 save
```

Verify it's running:
```bash
pm2 status
pm2 logs cv-showcase
```

## Step 3: Configure Nginx

### 3.1 Update Nginx configuration

```bash
# Edit the nginx.conf file with your domain
sudo nano /etc/nginx/sites-available/cv-showcase
```

Copy the contents from `nginx.conf` in this project, and replace `your-domain.com` with your actual domain (or use your EC2 public IP for testing).

### 3.2 Enable the site

```bash
sudo ln -s /etc/nginx/sites-available/cv-showcase /etc/nginx/sites-enabled/
sudo nginx -t  # Test configuration
sudo systemctl reload nginx
```

### 3.3 Configure firewall

```bash
# Allow HTTP and HTTPS
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

## Step 4: SSL Setup (Optional but Recommended)

### 4.1 Install Certbot

```bash
sudo apt install certbot python3-certbot-nginx -y
```

### 4.2 Obtain SSL certificate

```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

Follow the prompts. Certbot will automatically update your Nginx configuration.

### 4.3 Auto-renewal

Certbot sets up auto-renewal automatically. Test it:
```bash
sudo certbot renew --dry-run
```

## Step 5: Update Nginx config for SSL

After SSL is set up, update `/etc/nginx/sites-available/cv-showcase` to use the HTTPS configuration (uncomment the SSL server block and comment out the HTTP one).

```bash
sudo nano /etc/nginx/sites-available/cv-showcase
sudo nginx -t
sudo systemctl reload nginx
```

## Step 6: Environment Variables (if needed)

If your app needs environment variables:

```bash
# Create .env.local file
nano /home/ubuntu/cv/.env.local

# Add your variables
# NODE_ENV=production
# NEXT_PUBLIC_API_URL=...
```

## Maintenance

### Deploy updates

```bash
# SSH into your EC2 instance
cd /home/ubuntu/cv

# If using Git
git pull origin main

# Run deployment script
./deploy.sh
```

### Useful PM2 commands

```bash
pm2 status              # Check app status
pm2 logs cv-showcase    # View logs
pm2 restart cv-showcase # Restart app
pm2 stop cv-showcase    # Stop app
pm2 monit               # Monitor resources
```

### Useful Nginx commands

```bash
sudo nginx -t                    # Test configuration
sudo systemctl reload nginx      # Reload configuration
sudo systemctl status nginx      # Check status
sudo tail -f /var/log/nginx/access.log  # View access logs
sudo tail -f /var/log/nginx/error.log   # View error logs
```

## Troubleshooting

### App not accessible

1. Check if PM2 process is running: `pm2 status`
2. Check app logs: `pm2 logs cv-showcase`
3. Verify Nginx is running: `sudo systemctl status nginx`
4. Check firewall: `sudo ufw status`
5. Verify security groups allow HTTP/HTTPS traffic (port 80/443)

### Port already in use

```bash
# Check what's using port 3000
sudo lsof -i :3000

# Kill the process if needed
sudo kill -9 <PID>
```

### Nginx 502 Bad Gateway

- Check if the app is running on port 3000: `pm2 logs cv-showcase`
- Verify Nginx proxy_pass points to `http://localhost:3000`
- Check SELinux if enabled (usually not on Ubuntu)

## Security Best Practices

1. **Keep system updated**: `sudo apt update && sudo apt upgrade`
2. **Use SSL**: Always use HTTPS in production
3. **Firewall**: Configure UFW to only allow necessary ports
4. **SSH keys**: Use SSH keys instead of passwords
5. **Environment variables**: Never commit secrets to Git
6. **PM2 logs**: Regularly check logs for errors

## Optional: CI/CD Setup

Consider setting up GitHub Actions or GitLab CI to automate deployments:

1. Push to repository triggers deployment
2. SSH into EC2
3. Pull latest changes
4. Run `deploy.sh`

This setup gives you a production-ready Next.js application running on EC2 with PM2 for process management and Nginx as a reverse proxy with SSL support.
