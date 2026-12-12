import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SITE, SERVICES } from '../../../client/src/seo/seoData.js';
import { env } from '../config/env.js';
import { submitEnquiry } from '../controllers/public/enquiry.controller.js';

const VALID_CATEGORIES = [
  'Residential Property',
  'Commercial Property',
  'Industrial Property',
  'Land / Plots',
  'Hotels / Hospitality',
  'Leasing',
  'Exchange Property',
  'Sick Property',
  'Other'
];

const textResult = (value) => ({
  content: [{ type: 'text', text: JSON.stringify(value, null, 2) }]
});

export const createMcpServer = () => {
  const server = new McpServer(
    { name: 'com.sushitaventures/real-estate', version: '1.0.0' },
    {
      instructions:
        'Use read-only tools for business information and services. Submit a property enquiry only after the user explicitly authorizes sending their contact details to Sushita Ventures.'
    }
  );

  server.registerTool(
    'get_business_info',
    {
      title: 'Get Sushita Ventures business information',
      description: 'Returns public company, office, and contact information.',
      inputSchema: {}
    },
    async () =>
      textResult({
        name: SITE.name,
        legalName: SITE.legalName,
        tagline: SITE.tagline,
        website: env.SITE_URL,
        email: SITE.email,
        telephone: SITE.telephone,
        address: SITE.address,
        areaServed: SITE.areaServed,
        founders: SITE.founders
      })
  );

  server.registerTool(
    'list_services',
    {
      title: 'List real-estate services',
      description: 'Returns Sushita Ventures’ published real-estate service descriptions and page URLs.',
      inputSchema: {}
    },
    async () =>
      textResult(
        SERVICES.map(({ title, slug, tagline, overview }) => ({
          title,
          description: `${tagline} ${overview}`,
          url: `${env.SITE_URL}/services/${slug}/`
        }))
      )
  );

  server.registerTool(
    'submit_property_enquiry',
    {
      title: 'Submit a property enquiry',
      description:
        'Submits a property enquiry to Sushita Ventures. This sends the user’s contact details to the company and may email the user. Call only after the user explicitly authorizes submission.',
      inputSchema: {
        fullName: z.string().trim().min(1).max(120),
        phoneNumber: z.string().trim().regex(/^\d{7,15}$/),
        email: z.string().trim().email().max(254).optional(),
        city: z.string().trim().min(1).max(120),
        lookingFor: z.enum(VALID_CATEGORIES),
        requirement: z.string().trim().max(5000).optional(),
        userAuthorized: z.literal(true).describe('Must be true only after the user explicitly approves sending this enquiry.')
      }
    },
    async ({ userAuthorized, ...enquiry }, extra) => {
      if (userAuthorized !== true) {
        return { content: [{ type: 'text', text: 'Explicit user authorization is required before submitting an enquiry.' }], isError: true };
      }

      const response = {
        statusCode: 200,
        payload: null,
        status(statusCode) {
          this.statusCode = statusCode;
          return this;
        },
        json(payload) {
          this.payload = payload;
          return this;
        }
      };

      // Forward real headers so the lead keeps its x-forwarded-for IP and user-agent.
      await submitEnquiry({ body: enquiry, headers: extra?.requestInfo?.headers ?? {}, socket: null }, response);
      if (!response.payload) {
        throw new Error('The enquiry controller returned no response.');
      }

      const message = response.payload.message || response.payload.error?.message;
      if (!message) {
        throw new Error('The enquiry controller returned an unexpected response.');
      }

      return {
        content: [{ type: 'text', text: message }],
        ...(response.statusCode >= 400 && { isError: true })
      };
    }
  );

  return server;
};
