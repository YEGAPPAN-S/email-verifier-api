// api/verify.js
// Vercel Serverless Function for Email Verification

const dns = require('dns').promises;

// Skip domains that commonly show errors
const SKIP_DOMAINS = ['yahoo.com', 'outlook.com', 'hotmail.com', 'aol.com'];

async function verifyEmail(email) {
  email = email.trim().toLowerCase();
  
  // Basic format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      valid: false,
      reason: 'Invalid email format',
      success: true
    };
  }
  
  const domain = email.split('@')[1];
  
  // Check skip domains
  if (SKIP_DOMAINS.includes(domain)) {
    return {
      valid: false,
      reason: 'Domain skipped (known to show errors)',
      success: true
    };
  }
  
  try {
    // Check MX records (mail server exists)
    const mxRecords = await dns.resolveMx(domain);
    
    if (!mxRecords || mxRecords.length === 0) {
      return {
        valid: false,
        reason: 'Domain has no mail server',
        success: true
      };
    }
    
    // Has MX records = likely valid
    return {
      valid: true,
      reason: 'Valid email address (MX verified)',
      success: true
    };
    
  } catch (error) {
    // DNS lookup failed
    if (error.code === 'ENOTFOUND' || error.code === 'ENODATA') {
      return {
        valid: false,
        reason: 'Domain does not exist',
        success: true
      };
    }
    
    return {
      valid: false,
      reason: 'Verification failed: ' + error.message,
      success: true
    };
  }
}

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  // Only allow GET
  if (req.method !== 'GET') {
    return res.status(405).json({
      valid: false,
      reason: 'Method not allowed',
      success: false
    });
  }
  
  const email = req.query.email;
  
  if (!email) {
    return res.status(400).json({
      valid: false,
      reason: 'Email parameter is required',
      success: false
    });
  }
  
  const result = await verifyEmail(email);
  res.status(200).json(result);
}
