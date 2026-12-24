#!/usr/bin/env node
// Lightweight CLI tester for B2BCostHub Hosted MCP Servers
const ENDPOINTS = {
  payments: 'https://requisite-epaulet--b2b-payment-fee-intelligence.apify.actor/mcp',
  llm: 'https://requisite-epaulet--live-llm-cloud-pricing-mcp.apify.actor/mcp',
  tax: 'https://requisite-epaulet--us-llc-tax-mcp.apify.actor/mcp',
  ecommerce: 'https://requisite-epaulet--ecommerce-seller-margin-mcp.apify.actor/mcp'
};

const token = process.env.APIFY_TOKEN;
const target = process.argv[2] || 'payments';
if (!token) {
  console.error('Set APIFY_TOKEN environment variable first. Docs: https://b2bcosthub.com/mcp-api/');
  process.exit(1);
}
const url = (ENDPOINTS[target] || ENDPOINTS.payments) + '?token=' + encodeURIComponent(token);
const res = await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} })
});
console.log(await res.text());
