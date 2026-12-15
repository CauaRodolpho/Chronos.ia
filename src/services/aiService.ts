import { isInsight } from '../utils/insight'

interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
}

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible'
    content: string
  }
  diagnosis: {
    content: string
  }
  suggestions: {
    items: string[]
  }
  extraIncome: {
    items: string[]
  }
  investment: {
    items: string[]
  }
  motivation: {
    content: string
  }
}

export interface ChatMessage {
  role: 'user' | 'model'
  text: string
}

const callGeminiAPI = async (
  contents: { role: 'user' | 'model'; parts: { text: string }[] }[],
  systemInstruction?: string,
  signal?: AbortSignal,
  format?: 'json',
) => {
  const timeout = AbortSignal.timeout(55000)
  const response = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    body: JSON.stringify({
      contents,
      ...(format && { format }),
      ...(systemInstruction && {
        systemInstruction: { parts: [{ text: systemInstruction }] },
      }),
    }),
  })

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.error ?? 'O serviço de análise está indisponível.')
  }

  return (await response.json()) as GeminiResponse
}

export const getInsight = async (prompt: string, signal?: AbortSignal) => {
  const response = await callGeminiAPI(
    [{ role: 'user', parts: [{ text: prompt }] }],
    undefined,
    signal,
    'json',
  )
  const json = response.candidates?.[0]?.content?.parts
    ?.filter((part) => typeof part.text === 'string')
    .map((part) => part.text)
    .join('')
  if (!json) throw new Error('A análise retornou vazia. Tente novamente.')
  const result: unknown = JSON.parse(
    json.replace(/^```(?:json)?\s*|\s*```$/g, '').trim(),
  )
  if (!isInsight(result))
    throw new Error('A análise não veio no formato esperado. Tente novamente.')
  return result as InsightData
}

export const sendChatMessage = async (
  history: ChatMessage[],
  systemInstruction: string,
) => {
  const contents = history.map((message) => ({
    role: message.role,
    parts: [{ text: message.text }],
  }))

  const response = await callGeminiAPI(contents, systemInstruction)
  return response.candidates[0].content.parts[0].text
}
