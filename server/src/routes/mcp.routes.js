import { Router } from 'express';
import { handleMcpRequest } from '../controllers/mcp.controller.js';
import { enquiryRateLimiter } from '../middlewares/rate-limit.middleware.js';

const router = Router();

router.post('/', enquiryRateLimiter, handleMcpRequest);
router.all('/', (req, res) =>
  res
    .set('Allow', 'POST')
    .status(405)
    .json({
      jsonrpc: '2.0',
      id: req.body?.id ?? null,
      error: { code: -32000, message: 'This MCP server supports POST requests only.' }
    })
);

export default router;
