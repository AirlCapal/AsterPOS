/**
 * Aster POS Landing Page - Contact & Lead Forwarder
 * Vercel Serverless Function (api/connect.js)
 * 
 * Receives the "Let's Connect" form payload and forwards it reliably.
 * You can set an environment variable or standard webhook URL in Vercel settings.
 */

export default async function handler(req, res) {
  // Set CORS headers so the frontend can call this endpoint cleanly
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    const { contactName, businessName, emailOrPhone, storeStage, storeType, message } = req.body || {};

    if (!contactName || !emailOrPhone) {
      return res.status(400).json({ error: 'Name and email/phone are required.' });
    }

    const leadData = {
      timestamp: new Date().toISOString(),
      contactName,
      businessName: businessName || 'Not specified',
      emailOrPhone,
      storeStage: storeStage || 'startup',
      storeType: storeType || 'cafe',
      message: message || '',
    };

    console.log('--- NEW ASTER POS INQUIRY RECEIVED ---', leadData);

    // If an external webhook is provided in Vercel environment variables:
    const targetWebhook = process.env.LEAD_WEBHOOK_URL;
    if (targetWebhook) {
      try {
        await fetch(targetWebhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadData)
        });
      } catch (err) {
        console.warn('Forwarding to external webhook failed:', err.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Inquiry received successfully.',
      lead: leadData
    });
  } catch (error) {
    console.error('Lead processing error:', error);
    return res.status(500).json({ error: 'Internal server error processing inquiry.' });
  }
}
