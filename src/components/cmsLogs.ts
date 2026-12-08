import { getCmsSession } from './cmsSession'

export type LogEntry = { time: string; user: string; action: string; details: string; ip: string }

export const LOG_ACTION_LABELS: Record<string, string> = {
  login: 'Autentificare',
  'login-fail': 'Login eșuat',
  logout: 'Deconectare',
  publish: 'Publicare',
}

export async function fetchCmsLogs(): Promise<LogEntry[]> {
  const session = getCmsSession()
  const res = await fetch('/api.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'logs', token: session?.token ?? '' }),
  })
  const data = (await res.json().catch(() => null)) as
    | { ok?: boolean; entries?: LogEntry[]; error?: string }
    | null
  if (!res.ok || !data?.ok) throw new Error(data?.error ?? 'Nu s-au putut încărca logurile.')
  return Array.isArray(data.entries) ? data.entries : []
}
