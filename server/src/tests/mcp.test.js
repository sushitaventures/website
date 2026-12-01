import assert from 'node:assert/strict';
import http from 'node:http';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';

process.env.NODE_ENV = 'test';
process.env.SMTP_HOST = '';
process.env.SMTP_USER = '';
process.env.SMTP_PASS = '';

const [{ default: app }, { Enquiry }] = await Promise.all([
  import('../app.js'),
  import('../models/Enquiry.js')
]);

const mongod = await MongoMemoryServer.create();
let server;

const sendMcp = async (baseUrl, message) => {
  const response = await fetch(`${baseUrl}/api/v1/mcp`, {
    method: 'POST',
    headers: {
      Accept: 'application/json, text/event-stream',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(message)
  });
  const body = await response.json();
  return { response, body };
};

try {
  await mongoose.connect(mongod.getUri());
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const initialized = await sendMcp(baseUrl, {
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2025-11-25',
      capabilities: {},
      clientInfo: { name: 'mcp-integration-test', version: '1.0.0' }
    }
  });
  assert.equal(initialized.response.status, 200);
  assert.equal(initialized.body.result.serverInfo.name, 'com.sushitaventures/real-estate');

  const listedTools = await sendMcp(baseUrl, {
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/list',
    params: {}
  });
  assert.deepEqual(
    listedTools.body.result.tools.map((tool) => tool.name),
    ['get_business_info', 'list_services', 'submit_property_enquiry']
  );
  assert(
    listedTools.body.result.tools
      .find((tool) => tool.name === 'submit_property_enquiry')
      .inputSchema.required.includes('userAuthorized')
  );

  const businessInfo = await sendMcp(baseUrl, {
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: { name: 'get_business_info', arguments: {} }
  });
  assert.equal(businessInfo.body.result.isError, undefined);
  assert.match(businessInfo.body.result.content[0].text, /Sushita Ventures/);

  const services = await sendMcp(baseUrl, {
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: { name: 'list_services', arguments: {} }
  });
  assert.equal(JSON.parse(services.body.result.content[0].text).length, 8);

  const email = `mcp-test-${Date.now()}@example.com`;
  for (let id = 5; id <= 7; id += 1) {
    const submission = await sendMcp(baseUrl, {
      jsonrpc: '2.0',
      id,
      method: 'tools/call',
      params: {
        name: 'submit_property_enquiry',
        arguments: {
          fullName: 'MCP Integration Test',
          phoneNumber: '1234567890',
          email,
          city: 'Zirakpur',
          lookingFor: 'Residential Property',
          requirement: 'Integration test submission',
          userAuthorized: true
        }
      }
    });
    assert.equal(submission.response.status, 200);
    assert.equal(submission.body.result.isError, undefined);
  }
  assert.equal(await Enquiry.countDocuments({ email }), 1);

  const rateLimited = await sendMcp(baseUrl, {
    jsonrpc: '2.0',
    id: 8,
    method: 'tools/call',
    params: {
      name: 'submit_property_enquiry',
      arguments: {
        fullName: 'MCP Integration Test',
        phoneNumber: '1234567890',
        email,
        city: 'Zirakpur',
        lookingFor: 'Residential Property',
        userAuthorized: true
      }
    }
  });
  assert.equal(rateLimited.response.status, 429);
  assert.equal(rateLimited.body.jsonrpc, '2.0');
  assert.equal(rateLimited.body.id, 8);
  assert.equal(rateLimited.body.error.code, -32029);

  // JSON-RPC batches are counted too (shared bucket), so they can't bypass the limit.
  const batch = [{ jsonrpc: '2.0', id: 9, method: 'tools/list' }];
  for (let i = 0; i < 3; i += 1) await sendMcp(baseUrl, batch);
  assert.equal((await sendMcp(baseUrl, batch)).response.status, 429);

  const invalidOrigin = await fetch(`${baseUrl}/api/v1/mcp`, {
    method: 'POST',
    headers: {
      Accept: 'application/json, text/event-stream',
      'Content-Type': 'application/json',
      Origin: 'https://untrusted.example'
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: 9, method: 'tools/list', params: {} })
  });
  assert.equal(invalidOrigin.status, 403);

  const unsupportedMethod = await fetch(`${baseUrl}/api/v1/mcp`);
  assert.equal(unsupportedMethod.status, 405);

  console.log('MCP integration tests passed.');
} finally {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await mongoose.disconnect();
  await mongod.stop();
}
