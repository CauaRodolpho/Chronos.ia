const buckets = new Map()
export const config = { maxDuration: 60 }
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Método inválido.' })
  }
  const origins = new Set([
    'https://chronosai-one.vercel.app',
    ...[process.env.VERCEL_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL]
      .filter(Boolean)
      .map((host) => `https://${host}`),
  ])
  if (
    process.env.NODE_ENV !== 'production' &&
    /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(req.headers.origin || '')
  )
    origins.add(req.headers.origin)
  if (!origins.has(req.headers.origin))
    return res.status(403).json({ error: 'Origem não autorizada.' })
  const ip = String(
    req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown',
  )
    .split(',')[0]
    .trim()
  const now = Date.now()
  for (const [id, entry] of buckets) if (entry.until <= now) buckets.delete(id)
  const entry = buckets.get(ip) || { count: 0, until: now + 60000 }
  if (entry.count >= 5 || buckets.size >= 10000) {
    res.setHeader('Retry-After', '60')
    return res
      .status(429)
      .json({ error: 'Aguarde um minuto antes de tentar novamente.' })
  }
  entry.count++
  buckets.set(ip, entry)
  let body = req.body
  if (typeof body === 'string') {
    if (body.length > 30000)
      return res.status(413).json({ error: 'Solicitação muito grande.' })
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ error: 'Solicitação inválida.' })
    }
  }
  const contents = body?.contents
  const instruction = body?.systemInstruction?.parts
  const partsOK = (parts) =>
    Array.isArray(parts) &&
    parts.length > 0 &&
    parts.length <= 2 &&
    parts.every((p) => typeof p?.text === 'string' && p.text.length <= 12000)
  if (
    !Array.isArray(contents) ||
    !contents.length ||
    contents.length > 20 ||
    contents.some(
      (c) => !['user', 'model'].includes(c?.role) || !partsOK(c.parts),
    ) ||
    (instruction && !partsOK(instruction)) ||
    JSON.stringify(body).length > 30000
  )
    return res.status(400).json({ error: 'Solicitação inválida.' })
  // Compatibility during migration: the legacy variable is read only on the server.
  const key = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY
  if (!key)
    return res.status(503).json({
      error: 'Análise indisponível. Seus cálculos continuam disponíveis.',
    })
  try {
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'
    if (!/^[a-zA-Z0-9.-]+$/.test(model)) throw new Error('Invalid model')
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        signal: AbortSignal.timeout(45000),
        body: JSON.stringify({
          contents,
          ...(instruction && { systemInstruction: { parts: instruction } }),
          generationConfig: {
            maxOutputTokens: 8192,
            ...(body.format === 'json' && { responseMimeType: 'application/json' }),
          },
        }),
      },
    )
    if (!response.ok) {
      console.error('ai-provider-failure', { status: response.status, model })
      return res.status(response.status === 429 ? 429 : 502).json({
        error:
          response.status === 429
            ? 'O limite de uso da análise foi atingido. Aguarde antes de tentar novamente.'
            : 'O serviço de análise está indisponível. Seus cálculos continuam disponíveis.',
      })
    }
    const data = await response.json()
    if (
      !data.candidates?.[0]?.content?.parts?.some(
        (part) => typeof part.text === 'string',
      )
    )
      return res.status(502).json({ error: 'A análise retornou vazia.' })
    return res.status(200).json({ candidates: data.candidates })
  } catch (error) {
    const timedOut = error?.name === 'TimeoutError' || error?.name === 'AbortError'
    console.error('ai-request-failure', { kind: timedOut ? 'timeout' : 'connection' })
    return res.status(timedOut ? 504 : 502).json({
      error: timedOut
        ? 'A análise demorou mais que o esperado. Tente novamente.'
        : 'Não foi possível conectar ao serviço de análise. Seus cálculos continuam disponíveis.',
    })
  }
}
