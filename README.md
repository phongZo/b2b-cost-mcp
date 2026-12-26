# B2BCostHub calculator servers

Estimate LLM token costs, payment fees, marketplace margins and US company costs from a terminal or an MCP client. This repository contains a small Node.js client and four connection manifests. The tools run on Apify.

**Pricing.** Check the linked Store pages before connecting. Each result costs $0.005 at the listed rate, plus an Actor startup charge. Ten results cost $0.05 before startup. Listing tools may start an Actor. You can try the [interactive calculators](https://b2bcosthub.com/) free without an API token.

## Estimate the cost of 1,000 RAG queries for free

From a checkout with Node.js 22 or newer, run this example to compare three models. It reads the [public OpenRouter price catalog](https://openrouter.ai/docs/api/api-reference/models/get-models). No API token or Apify run is needed. Token counts stay on your machine.

```sh
node examples/rag-budget.mjs 2500 400 1000 > baseline.csv
node examples/rag-budget.mjs 4500 400 1000 > more-context.csv
node --test examples/rag-budget.test.mjs
```

The arguments are input tokens per question, output tokens per answer and number of questions. Each file separates input and output spend. Increasing the prompt by 2,000 tokens per question adds two million input tokens across 1,000 questions. Compare that extra expense with the improvement in answer quality on your own evaluation set.

For example, at $0.05 per million input tokens and $0.40 per million output tokens, the first workload costs $0.125 for input and $0.160 for output. The total is $0.285. The script uses current standard text rates, which may differ from the example. It excludes retrieval, embeddings, retries, cache savings, request fees and infrastructure.

Check the same workload in a browser and adjust monthly traffic in [GPT-5 Nano](https://b2bcosthub.com/calculators/openai-gpt-5-nano-pricing-calculator-enterprise-rag-250m-tokens/#query-cost), [Gemini 2.5 Flash Lite](https://b2bcosthub.com/calculators/google-gemini-2-5-flash-lite-pricing-calculator-enterprise-rag-250m-tokens/#query-cost) or [Claude Haiku 4.5](https://b2bcosthub.com/calculators/anthropic-claude-haiku-4-5-pricing-calculator-enterprise-rag-250m-tokens/#query-cost). At 100,000 questions, the baseline requires 250 million input and 40 million output tokens.

## Set a monthly token budget

Try our free [Token Budget Planner for LLM Requests](https://www.agensi.io/skills/token-budget-planner-for-llm-requests) with a compatible agent and a free Agensi account. Paste aggregate token counts and prices. Keep API keys and private prompts out of the chat.

> We serve 100,000 requests each month, averaging 2,500 input tokens and 400 output tokens per request. Our rates are $1 per million input tokens and $5 per million output tokens. How can we stay within $400 without shortening answers?

At these example rates, the baseline is $450. Keeping 400 output tokens leaves room for 2,000 input tokens per request on average. See the [calculation and quality check](https://b2bcosthub.com/ai-cloud/#token-budget).

## Pick a tool

| CLI name | Apify Store | Data and assumptions |
| --- | --- | --- |
| `llm` | [LLM token costs](https://apify.com/requisite_epaulet/live-llm-cloud-pricing-mcp) | Standard OpenRouter input and output prices at request time, before other charges. |
| `payments` | [Payment fees](https://apify.com/requisite_epaulet/b2b-payment-fee-intelligence) | Sample fees and a separate USD exchange-rate snapshot when available. |
| `ecommerce` | [Seller margins](https://apify.com/requisite_epaulet/ecommerce-seller-margin-mcp) | Illustrative platform, acquisition and fulfillment assumptions. |
| `tax` | [US LLC costs](https://apify.com/requisite_epaulet/us-llc-tax-mcp/input-schema) | Sample filing costs and simplified 2026 federal estimates. Check each state's requirements with a professional. |

## Compare one model

Use Node.js 22 or newer. Set `APIFY_TOKEN` through your local environment or secret manager. Keep it out of URLs, source files and chat. Run these commands from a local checkout in a POSIX shell.

```sh
node bin/cli.mjs llm
node bin/cli.mjs llm --run '{"modelIds":"openai/gpt-5-nano","monthlyInputTokensMillions":50,"monthlyOutputTokensMillions":15,"maxModels":1}'
```

The first command prints the input schema. The second requests one billable result. Multiply the input price per million by 50 and the output price per million by 15, then add them to reproduce the monthly estimate. Model availability can change.

## Configure a client

[Copy a configuration for Cursor or Claude Desktop](https://b2bcosthub.com/mcp-api/#connect). Each file in [servers](./servers) describes one Streamable HTTP endpoint. For a client that supports custom headers, set the Authorization header locally to `Bearer YOUR_APIFY_TOKEN`. The [official registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.b2bcosthub) lists these servers under `com.b2bcosthub`.

| Tool | Remote URL |
| --- | --- |
| B2BCostHub LLM Token Costs | `https://requisite-epaulet--live-llm-cloud-pricing-mcp.apify.actor/mcp` |
| B2BCostHub Payment Fees | `https://requisite-epaulet--b2b-payment-fee-intelligence.apify.actor/mcp` |
| B2BCostHub Seller Margins | `https://requisite-epaulet--ecommerce-seller-margin-mcp.apify.actor/mcp` |
| B2BCostHub US LLC Cost Estimates | `https://requisite-epaulet--us-llc-tax-mcp.apify.actor/mcp` |

## Check a result

- [AI and cloud](https://b2bcosthub.com/ai-cloud/)
- [Payment processing](https://b2bcosthub.com/payments/)
- [Seller margins](https://b2bcosthub.com/ecommerce/)
- [US filing scenarios](https://b2bcosthub.com/us-tax/)

The website uses snapshots. Differences in dates, workload, product coverage and fee assumptions affect comparisons. For corrections, contact partner@b2bcosthub.com with the example and public source, omitting any sensitive data.

The files in this repository are available under the [MIT license](./LICENSE).
