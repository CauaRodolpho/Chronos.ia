import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/ai.mjs'
function response() {
  return {
    code: 200,
    headers: {},
    payload: null,
    setHeader(k, v) {
      this.headers[k] = v
    },
    status(n) {
      this.code = n
      return this
    },
    json(body) {
      this.payload = body
      return this
    },
  }
}
const request = (body, ip = 'test') => ({
  method: 'POST',
  headers: {
    origin: 'https://chronosai-one.vercel.app',
    'x-forwarded-for': ip,
  },
  body,
})
const valid = {
  contents: [{ role: 'user', parts: [{ text: 'Synthetic test' }] }],
}
test('only valid same-site POST requests reach the provider', async () => {
  const original = globalThis.fetch
  let calls = 0
  globalThis.fetch = async () => {
    calls++
    throw new Error('must not reach provider')
  }
  try {
    for (const req of [
      { ...request(valid), method: 'GET' },
      { ...request(valid), headers: { origin: 'https://untrusted.example' } },
      request({ contents: [] }),
    ]) {
      const res = response()
      await handler(req, res)
      assert.ok(res.code >= 400)
    }
    assert.equal(calls, 0)
  } finally {
    globalThis.fetch = original
  }
})
test('returns unavailable without leaking credentials and limits retries', async () => {
  const old = process.env.GEMINI_API_KEY,
    legacy = process.env.VITE_GEMINI_API_KEY
  delete process.env.GEMINI_API_KEY
  delete process.env.VITE_GEMINI_API_KEY
  try {
    const res = response()
    await handler(request(valid, 'missing-key'), res)
    assert.equal(res.code, 503)
    for (let i = 0; i < 5; i++)
      await handler(request(valid, 'limited'), response())
    const limited = response()
    await handler(request(valid, 'limited'), limited)
    assert.equal(limited.code, 429)
  } finally {
    if (old !== undefined) process.env.GEMINI_API_KEY = old
    if (legacy !== undefined) process.env.VITE_GEMINI_API_KEY = legacy
  }
})
test('server forwards an approved payload and keeps API credentials out of the response', async () => {
  const original = globalThis.fetch,
    old = process.env.GEMINI_API_KEY
  process.env.GEMINI_API_KEY = 'synthetic-test-only'
  globalThis.fetch = async (url, options) => {
    assert.equal(options.headers['x-goog-api-key'], 'synthetic-test-only')
    assert.ok(!url.includes('synthetic-test-only'))
    return {
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: 'response' }] } }],
      }),
    }
  }
  try {
    const res = response()
    await handler(request(valid, 'valid'), res)
    assert.equal(res.code, 200)
    assert.ok(!JSON.stringify(res.payload).includes('synthetic-test-only'))
  } finally {
    globalThis.fetch = original
    if (old === undefined) delete process.env.GEMINI_API_KEY
    else process.env.GEMINI_API_KEY = old
  }
})
