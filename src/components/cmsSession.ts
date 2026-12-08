const SESSION_KEY = 'rsistems.cms.session'

export type CmsUser = { user: string; name: string }
export type CmsSession = CmsUser & { token: string; exp: number }

export function getCmsSession(): CmsSession | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null')
    if (!parsed || typeof parsed.token !== 'string' || typeof parsed.user !== 'string') return null
    if (typeof parsed.exp === 'number' && parsed.exp < Date.now() / 1000) {
      localStorage.removeItem(SESSION_KEY)
      return null
    }
    return parsed as CmsSession
  } catch {
    return null
  }
}

export function saveSession(session: CmsSession) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}
