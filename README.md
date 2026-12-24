# B2B Cost & Fee Intelligence MCP Servers (`b2b-cost-mcp`)

Real-time **Model Context Protocol (MCP)** tools for AI Agents, Claude Desktop, Cursor, Windsurf, and n8n workflows to compute exact B2B payment processing fees, cross-border FX spreads, live LLM token pricing (200+ models), US 50-state LLC & S-Corp statutory taxes, and e-commerce marketplace margins.

 Companion interactive web calculators (1,485+ static benchmarks): **[https://b2bcosthub.com](https://b2bcosthub.com)**

---

## Live Hosted MCP Endpoints & Interactive Calculators

| Domain / Cluster | Apify Store & Standby MCP Endpoint | Interactive Web Hub |
| :--- | :--- | :--- |
| **1. Payment Gateways, MoR & FX** *(Stripe, Wise, Paddle, Adyen, PayPal, Airwallex, Mercury)* | [`requisite_epaulet/b2b-payment-fee-intelligence`](https://apify.com/requisite_epaulet/b2b-payment-fee-intelligence)<br>`https://requisite-epaulet--b2b-payment-fee-intelligence.apify.actor/mcp` | [Payment Fee Calculators](https://b2bcosthub.com/payments/) & [Global Payroll Hub](https://b2bcosthub.com/payroll/) |
| **2. Live LLM & Cloud API Pricing** *(200+ live models: OpenAI, Anthropic, Gemini, DeepSeek, Llama)* | [`requisite_epaulet/live-llm-cloud-pricing-mcp`](https://apify.com/requisite_epaulet/live-llm-cloud-pricing-mcp)<br>`https://requisite-epaulet--live-llm-cloud-pricing-mcp.apify.actor/mcp` | [AI & Cloud Cost Benchmarks](https://b2bcosthub.com/ai-cloud/) |
| **3. US 50-State + DC LLC & S-Corp Taxes** *(Filing fees, annual reports, franchise taxes, W-2 splits)* | [`requisite_epaulet/us-llc-tax-mcp`](https://apify.com/requisite_epaulet/us-llc-tax-mcp)<br>`https://requisite-epaulet--us-llc-tax-mcp.apify.actor/mcp` | [51-Jurisdiction US Tax Matrix](https://b2bcosthub.com/us-tax/) |
| **4. E-Commerce Seller Margins** *(Shopify Basic/Grow/Advanced, Amazon FBA, TikTok Shop, Walmart, Etsy)* | [`requisite_epaulet/ecommerce-seller-margin-mcp`](https://apify.com/requisite_epaulet/ecommerce-seller-margin-mcp)<br>`https://requisite-epaulet--ecommerce-seller-margin-mcp.apify.actor/mcp` | [E-Commerce Margin Calculators](https://b2bcosthub.com/ecommerce/) |

---

## Quick Setup (Claude Desktop / Cursor / Windsurf)

Add any or all of the four Streamable HTTP MCP endpoints to your `mcpServers` configuration (replace `<YOUR_APIFY_TOKEN>` with a free or paid token from [Apify Console](https://console.apify.com/settings/integrations)):

```json
{
  "mcpServers": {
    "b2b-payment-fees": {
      "url": "https://requisite-epaulet--b2b-payment-fee-intelligence.apify.actor/mcp?token=<YOUR_APIFY_TOKEN>"
    },
    "live-llm-pricing": {
      "url": "https://requisite-epaulet--live-llm-cloud-pricing-mcp.apify.actor/mcp?token=<YOUR_APIFY_TOKEN>"
    },
    "us-llc-scorp-tax": {
      "url": "https://requisite-epaulet--us-llc-tax-mcp.apify.actor/mcp?token=<YOUR_APIFY_TOKEN>"
    },
    "ecommerce-margins": {
      "url": "https://requisite-epaulet--ecommerce-seller-margin-mcp.apify.actor/mcp?token=<YOUR_APIFY_TOKEN>"
    }
  }
}
```

Full tool schemas, REST examples, and machine-readable LLM index:
- **MCP & API Docs:** [https://b2bcosthub.com/mcp-api/](https://b2bcosthub.com/mcp-api/)
- **LLM Summary (`llms.txt`):** [https://b2bcosthub.com/llms.txt](https://b2bcosthub.com/llms.txt)
- **Complete 1,485-Tool Index (`llms-full.txt`):** [https://b2bcosthub.com/llms-full.txt](https://b2bcosthub.com/llms-full.txt)

---

## Featured Benchmarks on B2BCostHub
- [Stripe vs Wise Business Fee Calculator (UK)](https://b2bcosthub.com/calculators/stripe-vs-wise-business-fees-uk/)
- [Stripe vs Airwallex Cross-Border Fee Calculator](https://b2bcosthub.com/calculators/stripe-vs-airwallex-fees-uk/)
- [Deel vs Gusto Hiring & EOR Cost Calculator](https://b2bcosthub.com/calculators/deel-vs-gusto-cost-united-states/)
- [Texas LLC Filing & 5-Year Franchise Tax Calculator](https://b2bcosthub.com/calculators/texas-llc-cost/)
- [California S-Corp vs LLC Self-Employment Tax Savings Calculator](https://b2bcosthub.com/calculators/california-s-corp-tax-calculator/)
- [Shopify Basic vs Amazon FBA Seller Profit Margin Calculator](https://b2bcosthub.com/calculators/shopify-basic-vs-amazon-fba-margin-supplements/)

## License
MIT
