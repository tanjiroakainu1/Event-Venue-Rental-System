import { useEffect, useMemo, useRef, useState } from 'react'

type ChatRole = 'user' | 'assistant'

type ChatMessage = {
  id: string
  role: ChatRole
  content: string
}

const SYSTEM_PROMPT =
  'You are a helpful AI assistant inside the Event Venue Rental System app. Keep answers clear and practical. When you provide a list, format each item on its own line using numbered or bullet list style.'

const STARTER_MESSAGE: ChatMessage = {
  id: 'starter',
  role: 'assistant',
  content: 'Hi! I am your AI assistant. Ask me anything and I will help.',
}

const MAX_CONTEXT_MESSAGES = 8
const REQUEST_TIMEOUT_MS = 25000

function newMessageId() {
  return crypto.randomUUID()
}

function normalizeAssistantText(text: string) {
  const normalized = text
    .replace(/\r\n/g, '\n')
    // If numbered items are emitted inline (e.g., "1. A 2. B"), split them into lines.
    .replace(/\s+(\d+\.)\s+/g, '\n$1 ')
    // Also split inline bullet lists.
    .replace(/\s+([-*])\s+/g, '\n$1 ')
    .trim()
  return normalized
}

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([STARTER_MESSAGE])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)

  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY?.trim() ?? ''
  const model = import.meta.env.VITE_OPENROUTER_MODEL?.trim() || 'openai/gpt-4o-mini'

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading])

  useEffect(() => {
    if (!open) return
    const el = listRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [messages, loading, open])

  function updateAssistantMessage(messageId: string, content: string) {
    setMessages((prev) => prev.map((m) => (m.id === messageId ? { ...m, content } : m)))
  }

  function stopStreaming() {
    abortRef.current?.abort()
  }

  function recentContextMessages(nextMessages: ChatMessage[]) {
    return nextMessages.slice(-MAX_CONTEXT_MESSAGES).map((m) => ({ role: m.role, content: m.content }))
  }

  async function sendMessage() {
    const question = input.trim()
    if (!question || loading) return
    setInput('')
    setError(null)

    const userMessage: ChatMessage = { id: newMessageId(), role: 'user', content: question }
    const assistantMessage: ChatMessage = { id: newMessageId(), role: 'assistant', content: '' }
    const nextMessages = [...messages, userMessage, assistantMessage]
    setMessages(nextMessages)

    if (!apiKey) {
      setMessages((prev) => [
        ...prev,
        {
          id: newMessageId(),
          role: 'assistant',
          content:
            'OpenRouter API key is missing. Add VITE_OPENROUTER_API_KEY to .env.local and restart the dev server.',
        },
      ])
      return
    }

    const controller = new AbortController()
    abortRef.current = controller
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    setLoading(true)
    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'Event Venue Rental System',
        },
        body: JSON.stringify({
          model,
          temperature: 0.4,
          max_tokens: 250,
          stream: true,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...recentContextMessages(nextMessages.filter((m) => m.id !== assistantMessage.id)),
          ],
        }),
        signal: controller.signal,
      })

      if (!response.ok) {
        const data: { error?: { message?: string } } = await response.json().catch(() => ({}))
        throw new Error(data.error?.message || 'OpenRouter request failed.')
      }

      if (!response.body) {
        throw new Error('Model response stream is unavailable.')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let fullReply = ''

      while (true) {
        const { value, done } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''

        for (const line of lines) {
          const trimmed = line.trim()
          if (!trimmed.startsWith('data:')) continue
          const payload = trimmed.slice(5).trim()
          if (!payload || payload === '[DONE]') continue

          const json: { choices?: Array<{ delta?: { content?: string } }> } = JSON.parse(payload)
          const chunk = json.choices?.[0]?.delta?.content ?? ''
          if (!chunk) continue
          fullReply += chunk
          updateAssistantMessage(assistantMessage.id, normalizeAssistantText(fullReply))
        }
      }

      const finalReply = fullReply.trim()
      if (!finalReply) {
        updateAssistantMessage(
          assistantMessage.id,
          'I received an empty response. Please try again with a shorter prompt.',
        )
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.'
      const isAbort = err instanceof DOMException && err.name === 'AbortError'
      setError(isAbort ? 'Request stopped.' : message)
      updateAssistantMessage(
        assistantMessage.id,
        isAbort
          ? 'Stopped. You can send another prompt right away.'
          : 'I could not complete that request. Please check your API key/model and try again.',
      )
    } finally {
      window.clearTimeout(timeout)
      abortRef.current = null
      setLoading(false)
    }
  }

  function resetChat() {
    setMessages([STARTER_MESSAGE])
    setError(null)
    setInput('')
    abortRef.current?.abort()
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed z-[120] inline-flex min-h-12 items-center gap-2 rounded-full bg-slate-700 px-3 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-700/35 transition hover:bg-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600 sm:px-4"
        style={{
          bottom: 'max(1.25rem, env(safe-area-inset-bottom, 0px))',
          right: 'max(1rem, env(safe-area-inset-right, 0px))',
        }}
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs sm:h-5 sm:w-5">
          AI
        </span>
        <span className="max-w-[9rem] truncate sm:max-w-none">{open ? 'Close' : 'Ask AI'}</span>
      </button>

      {open && (
        <section
          className="fixed z-[119] flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[var(--shadow-elevated)] dark:border-slate-700 dark:bg-slate-900 max-sm:inset-x-3 max-sm:bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] max-sm:top-[max(0.75rem,env(safe-area-inset-top,0px))] max-sm:h-auto max-sm:max-h-[min(32rem,calc(100dvh-5.5rem-env(safe-area-inset-bottom,0px)-env(safe-area-inset-top,0px)))] sm:bottom-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:right-[max(1.25rem,env(safe-area-inset-right,0px))] sm:left-auto sm:top-auto sm:h-[min(32rem,calc(100dvh-6rem))] sm:w-[min(24rem,calc(100vw-2.5rem-env(safe-area-inset-left,0px)-env(safe-area-inset-right,0px)))]"
        >
          <header className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-100 px-3 py-2.5 sm:px-4 sm:py-3 dark:border-slate-800">
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">AI Assistant</h2>
              <p className="truncate text-xs text-slate-500">Model: {model}</p>
            </div>
            <button
              type="button"
              onClick={resetChat}
              className="min-h-9 shrink-0 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Reset
            </button>
          </header>

          <div
            ref={listRef}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto overflow-x-hidden overscroll-contain bg-slate-50/80 p-3 dark:bg-slate-950/40"
          >
            {messages.map((message) => (
              <article
                key={message.id}
                className={
                  message.role === 'user'
                    ? 'ml-6 max-w-[92%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-slate-700 px-3 py-2 text-sm text-white sm:ml-10 sm:max-w-[85%]'
                    : 'mr-6 max-w-[92%] whitespace-pre-wrap break-words rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 sm:mr-10 sm:max-w-[85%] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }
              >
                {message.content}
              </article>
            ))}
            {loading && (
              <p className="mr-6 max-w-[92%] rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 sm:mr-10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                Streaming response...
              </p>
            )}
          </div>

          <form
            className="shrink-0 border-t border-slate-100 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] dark:border-slate-800 sm:pb-3"
            onSubmit={(e) => {
              e.preventDefault()
              void sendMessage()
            }}
          >
            <label htmlFor="ai-prompt" className="sr-only">
              Ask AI
            </label>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
              <input
                id="ai-prompt"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="min-h-11 w-full min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 outline-none focus:border-slate-600 focus:ring-2 focus:ring-slate-600/20 sm:min-h-0 sm:py-2 sm:text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              />
              <div className="flex shrink-0 gap-2 sm:items-stretch">
                <button
                  type="submit"
                  disabled={!canSend}
                  className="min-h-11 flex-1 rounded-xl bg-slate-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0 sm:flex-none sm:px-3 sm:py-2"
                >
                  Send
                </button>
                {loading && (
                  <button
                    type="button"
                    onClick={stopStreaming}
                    className="min-h-11 flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:min-h-0 sm:flex-none sm:px-3 sm:py-2 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Stop
                  </button>
                )}
              </div>
            </div>
            {error && (
              <p className="mt-2 break-words text-xs text-red-600 dark:text-red-400">{error}</p>
            )}
          </form>
        </section>
      )}
    </>
  )
}
