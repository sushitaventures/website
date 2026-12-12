import rateLimit from 'express-rate-limit';
import { sendError } from '../utils/response.js';

export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 login requests per window
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return sendError(res, {
      statusCode: 429,
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many login attempts from this IP address. Please try again after 15 minutes.'
    });
  }
});

// Public enquiry form: each submission sends a thank-you to the typed address, so cap it per
// email address, or phone when no email is given (not per IP: without 'trust proxy', all visitors behind a host proxy share one IP).
export const enquiryRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3,
  skip: (req) =>
    req.baseUrl?.endsWith('/mcp') &&
    !Array.isArray(req.body) && // JSON-RPC batches are never skipped, so they can't sneak enquiries past the limit
    !(req.body?.method === 'tools/call' && req.body?.params?.name === 'submit_property_enquiry'),
  keyGenerator: (req) =>
    String(req.body?.params?.arguments?.email || req.body?.email || req.body?.params?.arguments?.phoneNumber || req.body?.phoneNumber || '').trim().toLowerCase() || 'anonymous',
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    const message = 'Too many enquiries from these contact details. Please try again later or email contact@sushitaventures.com.';
    if (req.baseUrl?.endsWith('/mcp')) {
      return res.status(429).json({
        jsonrpc: '2.0',
        id: req.body?.id ?? null,
        error: { code: -32029, message }
      });
    }
    return sendError(res, { statusCode: 429, code: 'TOO_MANY_REQUESTS', message });
  }
});
