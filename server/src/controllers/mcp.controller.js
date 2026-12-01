import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { allowedHosts, allowedOrigins } from '../config/cors-origins.js';
import { env } from '../config/env.js';
import { createMcpServer } from '../services/mcp.server.js';

export const handleMcpRequest = async (req, res, next) => {
  const server = createMcpServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
    enableDnsRebindingProtection: env.isProduction,
    allowedHosts,
    allowedOrigins,
    maxRequestBodySize: 64 * 1024
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    next(error);
  } finally {
    await server.close();
  }
};
