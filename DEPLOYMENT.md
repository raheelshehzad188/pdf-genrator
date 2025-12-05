# Server Deployment Guide

## Server پر Deploy کرنے کے لیے Steps:

### 1. Server Requirements:
- Node.js (v14 یا اس سے اوپر)
- Google Chrome یا Chromium browser
- Linux server (Ubuntu/Debian recommended)

### 2. Server پر Chrome/Chromium Install کریں:

**Ubuntu/Debian:**
```bash
sudo apt-get update
sudo apt-get install -y chromium-browser
# یا
sudo apt-get install -y google-chrome-stable
```

**CentOS/RHEL:**
```bash
sudo yum install -y chromium
```

### 3. Project Upload کریں:
```bash
# Git se clone karein ya files upload karein
git clone <your-repo-url>
cd project-folder
```

### 4. Dependencies Install کریں:
```bash
npm install
```

### 5. Chrome Path Set کریں (اگر auto-detect نہیں ہو رہا):
```bash
export CHROME_PATH=/usr/bin/chromium-browser
# یا
export CHROME_PATH=/usr/bin/google-chrome
```

### 6. Run کریں:

**Option A: Direct PDF Generation (CLI):**
```bash
# PDF generate karne ke liye
npm run pdf

# Ya directly
node pdf.js pdf
```

**Option B: Web Server/API Mode (Recommended for Production):**
```bash
# Express server start karein
npm start
# ya
npm run server

# Server port 3000 par chalega
# API endpoint: POST http://your-server:3000/generate-pdf
```

**API Usage Example:**
```bash
curl -X POST http://localhost:3000/generate-pdf \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://test.bcgolfguide.com/application/services/print_voucher.php?package_id=12894",
    "outputFile": "voucher_123.pdf"
  }'
```

### 7. PM2 se Background mein Run کریں (Optional):
```bash
# PM2 install karein
npm install -g pm2

# PM2 se run karein (Web Server mode - Recommended)
pm2 start server.js --name "pdf-generator-server"
pm2 save
pm2 startup

# Ya CLI mode ke liye
pm2 start pdf.js --name "pdf-generator" -- pdf
```

### 8. Environment Variables (Optional):
`.env` file bana kar:
```
CHROME_PATH=/usr/bin/chromium-browser
TARGET_URL=https://test.bcgolfguide.com/application/services/print_voucher.php?package_id=12894
OUTPUT_PDF=voucher_123.pdf
```

## Important Notes:
- Server par headless mode use karein (headless: true)
- Chrome ke liye `--no-sandbox` flag zaroori hai server par
- PDF files ko proper permissions deni hongi

