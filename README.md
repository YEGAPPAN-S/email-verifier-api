# Email Verifier API

Free email verification API - Deploy to Vercel, Railway, or Render in 2 minutes!

## 🚀 Quick Deploy

### Vercel (Recommended)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the button above
2. Sign in with GitHub (no credit card needed)
3. Click "Deploy"
4. Done! You'll get a URL like: `https://your-app.vercel.app`

### Railway
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new)

### Render
1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect this repo
4. Click "Create Web Service"

## 📖 API Usage

```bash
GET /api/verify?email=test@example.com
```

**Response:**
```json
{
  "valid": true,
  "reason": "Valid email address (MX verified)",
  "success": true
}
```

## 🎯 Features

- ✅ MX record verification
- ✅ Domain validation
- ✅ Email format checking
- ✅ Skip problematic domains
- ✅ CORS enabled
- ✅ 100% free hosting

## 🔧 Local Development

```bash
npm install
npm start
```

Test: http://localhost:3000/verify?email=test@gmail.com

## 📦 Files

- `api/verify.js` - Vercel serverless function
- `server.js` - Express server (Railway/Render)
- `package.json` - Dependencies
- `vercel.json` - Vercel config
- `Procfile` - Railway/Render config

## 💡 Integration

Use in your web app:

```javascript
const API_URL = 'https://your-app.vercel.app/api/verify';

const response = await fetch(`${API_URL}?email=test@example.com`);
const result = await response.json();

if (result.valid) {
  console.log('Email is valid!');
}
```

## 🌟 Accuracy

- Basic format: 100%
- MX records: ~85-90%
- Actual mailbox: Not checked (requires paid hosting)

## 📝 License

MIT - Free to use!
