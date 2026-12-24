import { test } from 'node:test'
import assert from 'node:assert/strict'
import { budget } from './rag-budget.mjs'

test('API prices are per token, including every generated answer', () => {
  const result = budget(0.05 / 1e6, 0.40 / 1e6, 2500, 400, 1000)
  assert.ok(Math.abs(result.totalUSD - 0.285) < 1e-9)
  assert.equal(budget(1, 1, 0, 0, 0).totalUSD, 0)
  assert.throws(() => budget(NaN, 1, 100, 200, 300))
  assert.throws(() => budget(1, 1, 100, -20, 300))
})
