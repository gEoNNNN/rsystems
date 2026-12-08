import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './AdminPage.css'
import Header from './Header'
import Footer from './Footer'
import SEO from './SEO'
import { useContent } from './ContentContext'
import { fetchCmsLogs, LOG_ACTION_LABELS, type LogEntry } from './cmsLogs'

function AdminLogsPage() {
  const { isAdmin } = useContent()
  const [entries, setEntries] = useState<LogEntry[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (!isAdmin) return
    let cancelled = false

    fetchCmsLogs()
      .then(list => {
        if (cancelled) return
        setEntries(list)
        setError('')
      })
      .catch(err => {
        if (cancelled) return
        setError(err instanceof Error ? err.message : 'Eroare la încărcarea logurilor.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [isAdmin, reloadKey])

  const reload = () => {
    setLoading(true)
    setError('')
    setReloadKey(k => k + 1)
  }

  return (
    <div className="admin-page">
      <SEO title="Jurnal de activitate" description="Loguri panou de administrare" noindex />
      <Header />
      <main className="admin-main">
        <div className="admin-card">
          <h1>Jurnal de activitate</h1>

          {!isAdmin ? (
            <p>Trebuie să fii autentificat. <Link to="/admin">Mergi la autentificare</Link>.</p>
          ) : (
            <>
              <p className="admin-note">Ultimele 300 de acțiuni: autentificări, deconectări și publicări.</p>
              <div className="admin-log-toolbar">
                <button className="admin-submit admin-submit--ghost" onClick={reload} disabled={loading}>
                  {loading ? 'Se încarcă…' : 'Reîncarcă'}
                </button>
                <Link to="/admin" className="admin-back">← Înapoi la panou</Link>
              </div>

              {error && <span className="admin-login-error">{error}</span>}

              {!error && !loading && entries.length === 0 && (
                <p className="admin-logs-empty">Nu există încă activitate înregistrată.</p>
              )}

              {entries.length > 0 && (
                <div className="admin-logs-scroll">
                  <table className="admin-logs">
                    <thead>
                      <tr>
                        <th>Data</th>
                        <th>Utilizator</th>
                        <th>Acțiune</th>
                        <th>Detalii</th>
                        <th>IP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {entries.map((entry, i) => (
                        <tr key={`${entry.time}-${i}`}>
                          <td className="admin-logs-date">
                            {new Date(entry.time).toLocaleString('ro-RO')}
                          </td>
                          <td>{entry.user}</td>
                          <td>
                            <span className={`admin-log-badge${entry.action === 'login-fail' ? ' admin-log-badge--bad' : ''}`}>
                              {LOG_ACTION_LABELS[entry.action] ?? entry.action}
                            </span>
                          </td>
                          <td>{entry.details}</td>
                          <td>{entry.ip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AdminLogsPage
