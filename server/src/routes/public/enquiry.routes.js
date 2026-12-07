import { Router } from 'express';
import { submitEnquiry } from '../../controllers/public/enquiry.controller.js';
import { enquiryRateLimiter } from '../../middlewares/rate-limit.middleware.js';
import { env } from '../../config/env.js';

const router = Router();

// No-JS fallback: the contact form posts here natively (urlencoded). Answer with a redirect back to
// the contact page instead of raw JSON. Origin is safe to trust here — CORS already rejected unknown ones.
const formPostFallback = (req, res, next) => {
  if (!req.is('application/x-www-form-urlencoded')) return next();
  const site = req.get('origin') || env.SITE_URL;
  res.json = (body) => res.redirect(303, `${site}/contact/?enquiry=${body?.success ? 'sent' : 'error'}#enquiry-form`);
  next();
};

// POST /api/v1/public/enquiries - Submit lead / contact enquiry
router.post('/', formPostFallback, enquiryRateLimiter, submitEnquiry);

export default router;
