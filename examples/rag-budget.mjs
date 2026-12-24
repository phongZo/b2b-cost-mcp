// Node.js 22+. This example reads a public catalog and never runs inference.
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

export function budget(inputPrice, outputPrice, prompt, answer, requests) {
  assert([inputPrice, outputPrice].every(n => Number.isFinite(n) && n >= 0), 'Invalid token rate')
  assert([prompt, answer, requests].every(n => Number.isSafeInteger(n) && n >= 0), 'Expected whole, nonnegative counts')
  const inputUSD = prompt * inputPrice * requests
  const outputUSD = answer * outputPrice * requests
  return {inputUSD, outputUSD, totalUSD: inputUSD + outputUSD}
}

const models = ['openai/gpt-5-nano', 'google/gemini-2.5-flash-lite', 'anthropic/claude-haiku-4.5']
const numeric = value => typeof value === 'string' && value.trim() ? Number(value) : NaN

async function main([prompt='2500', answer='400', requests='1000', ...extra]) {
  assert(!extra.length, 'Usage: node examples/rag-budget.mjs [input_tokens output_tokens query_count]')
  const counts = [prompt, answer, requests].map(numeric)
  budget(0, 0, ...counts)
  const response = await fetch('https://openrouter.ai/api/v1/models', {signal: AbortSignal.timeout(15000)})
  if (!response.ok) throw Error('Catalog returned HTTP ' + response.status)
  const {data} = await response.json()
  console.log('model,input_tokens_per_query,output_tokens_per_query,queries,input_usd,output_usd,total_usd')
  for (const id of models) {
    const model = data.find(m => m.id === id)
    if (!model) {
      console.error('Missing from public catalog: ' + id)
      process.exitCode = 1
      continue
    }
    const row = budget(numeric(model.pricing.prompt), numeric(model.pricing.completion), ...counts)
    console.log([id, ...counts, ...Object.values(row).map(usd => usd.toFixed(6))].join(','))
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main(process.argv.slice(2))
}
