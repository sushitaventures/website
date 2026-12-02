import { Router } from 'express';
import {
  listEnquiries,
  getEnquiry,
  updateEnquiryStatus,
  resendEnquiryEmail,
  sendThankYouEmail,
  deleteEnquiry,
  getRecipients,
  updateRecipients
} from '../../controllers/admin/enquiries.controller.js';
import { requireAdmin } from '../../middlewares/auth.middleware.js';

const router = Router();

router.use(requireAdmin);

// GET /api/v1/admin/enquiries
router.get('/', listEnquiries);

// Lead notification recipients (registered before /:id so "settings" isn't read as an id)
router.get('/settings/recipients', getRecipients);
router.put('/settings/recipients', updateRecipients);

// GET /api/v1/admin/enquiries/:id
router.get('/:id', getEnquiry);

// PATCH /api/v1/admin/enquiries/:id
router.patch('/:id', updateEnquiryStatus);

// DELETE /api/v1/admin/enquiries/:id
router.delete('/:id', deleteEnquiry);

// POST /api/v1/admin/enquiries/:id/resend-email
router.post('/:id/resend-email', resendEnquiryEmail);

// POST /api/v1/admin/enquiries/:id/send-thank-you
router.post('/:id/send-thank-you', sendThankYouEmail);

export default router;
