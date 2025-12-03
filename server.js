// server.js
// Railway/Render/Fly.io Compatible Server

const express = require('express');
const dns = require('dns').promises;
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

const SKIP_DOMAINS = ['yahoo.com', 'outlook.com', 'hotmail.com', 'aol.com'];

async function verifyEmail(email) {
  email = email.trim().toLowerCase();
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      valid: false,
      reason: 'Invalid email format',
      success: true
    };
  }
  
  const domain = email.split('@')[1];
  
  if (SKIP_DOMAINS.includes(domain)) {
    return {
      valid: false,
      reason: 'Domain skipped (known to show errors)',
      success: true
    };
  }
  
  try {
    const mxRecords = await dns.resolveMx(domain);
    
    if (!mxRecords || mxRecords.length === 0) {
      return {
        valid: false,
        reason: 'Domain has no mail server',
        success: true
      };
    }
    
    return {
      valid: true,
      reason: 'Valid email address (MX verified)',
      success: true
    };
    
  } catch (error) {
    if (error.code === 'ENOTFOUND' || error.code === 'ENODATA') {
      return {
        valid: false,
        reason: 'Domain does not exist',
        success: true
      };
    }
    
    return {
      valid: false,
      reason: 'Verification failed',
      success: true
    };
  }
}

app.get('/verify', async (req, res) => {
  const email = req.query.email;
  
  if (!email) {
    return res.status(400).json({
      valid: false,
      reason: 'Email parameter is required',
      success: false
    });
  }
  
  const result = await verifyEmail(email);
  res.json(result);
});

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Email Verifier API',
    usage: '/verify?email=test@example.com'
  });
});

app.listen(PORT, () => {
  console.log(`Email Verifier running on port ${PORT}`);
});
