'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import styles from './login.module.css'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Veuillez remplir tous les champs.'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.message || 'Erreur de connexion'); return }
      router.push('/dashboard')
      router.refresh()
    } catch {
      setError('Erreur réseau.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <aside className={styles.panelLeft}>
        <div className={styles.brand}>
          <div className={styles.brandName}>SUNHELP</div>
          <div className={styles.brandTag}>Console de gestion</div>
        </div>
        <div className={styles.panelContent}>
          <h2 className={styles.panelQuote}>
            Gérez vos tickets<br />avec <em>clarté</em><br />et précision.
          </h2>
          <p className={styles.panelDesc}>Une plateforme unifiée pour suivre, prioriser et résoudre chaque demande.</p>
          <div className={styles.statsRow}>
            <div className={styles.stat}><span className={styles.statNum}>∞</span><span className={styles.statLabel}>Tickets</span></div>
            <div className={styles.stat}><span className={styles.statNum}>100%</span><span className={styles.statLabel}>Sécurisé</span></div>
            <div className={styles.stat}><span className={styles.statNum}>24/7</span><span className={styles.statLabel}>Disponible</span></div>
          </div>
        </div>
        <div className={styles.panelFooter}>
          <span className={styles.statusPill}><span className={styles.statusDot} />Système opérationnel</span>
        </div>
      </aside>

      <main className={styles.panelRight}>
        <div className={styles.formWrapper}>
          <div className={styles.formHeader}>
            <div className={styles.formEyebrow}>Espace sécurisé</div>
            <h1 className={styles.formTitle}>Bienvenue</h1>
            <p className={styles.formSubtitle}>Connectez-vous pour accéder à votre espace.</p>
          </div>

          {error && <div className={styles.errorBanner}>⚠ {error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldGroup}>
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="email">Email</label>
                <input className={styles.fieldInput} type="email" id="email"
                  placeholder="nom@entreprise.com" value={email}
                  onChange={e => { setEmail(e.target.value); setError('') }} />
              </div>
              <div className={styles.field}>
                <div className={styles.fieldRow}>
                  <label className={styles.fieldLabel} htmlFor="password">Mot de passe</label>
                  <Link href="#" className={styles.fieldLink}>Oublié ?</Link>
                </div>
                <input className={styles.fieldInput} type="password" id="password"
                  placeholder="••••••••" value={password}
                  onChange={e => { setPassword(e.target.value); setError('') }} />
              </div>
            </div>
            <button type="submit" className={styles.btnPrimary} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : <><span>Connexion</span><span>→</span></>}
            </button>
          </form>

          <div className={styles.divider}>ou</div>
          <div className={styles.formFooter}>
            Pas encore de compte ? <Link href="/auth/register">Créer un accès</Link>
          </div>
        </div>
      </main>
    </div>
  )
}
