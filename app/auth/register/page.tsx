'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import styles from './register.module.css'

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  function getStrength(pwd: string) {
    let s = 0
    if (pwd.length >= 8) s++
    if (/[A-Z]/.test(pwd)) s++
    if (/[a-z]/.test(pwd)) s++
    if (/\d/.test(pwd)) s++
    return s
  }
  const strength = getStrength(password)
  const strengthColor = strength <= 1 ? '#e74c3c' : strength <= 2 ? '#f39c12' : '#52b788'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!name || !email || !password) { setError('Veuillez remplir tous les champs.'); return }
    if (password.length < 8) { setError('Minimum 8 caractères.'); return }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) { setError('1 majuscule, 1 minuscule et 1 chiffre requis.'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.message || 'Erreur lors de la création'); return }
      setSuccess(true)
      setTimeout(() => { router.push('/dashboard'); router.refresh() }, 1200)
    } catch { setError('Erreur réseau.') }
    finally { setLoading(false) }
  }

  return (
    <div className={styles.page}>
      <aside className={styles.panelLeft}>
        <div className={styles.brand}>
          <div className={styles.brandName}>SUNHELP</div>
          <div className={styles.brandTag}>Console de gestion</div>
        </div>
        <div className={styles.panelContent}>
          <h2 className={styles.panelQuote}>Rejoignez<br />l&apos;équipe et<br /><em>commencez</em>.</h2>
          <ul className={styles.features}>
            {['Suivi des tickets en temps réel','Gestion des priorités','Rapports avancés','Accès sécurisé'].map(f => (
              <li key={f} className={styles.featureItem}><span className={styles.check}>✓</span>{f}</li>
            ))}
          </ul>
        </div>
        <div className={styles.panelFooter}>
          <span className={styles.statusPill}><span className={styles.statusDot} />Système opérationnel</span>
        </div>
      </aside>

      <main className={styles.panelRight}>
        <div className={styles.formWrapper}>
          <div className={styles.formHeader}>
            <div className={styles.formEyebrow}>Création de compte</div>
            <h1 className={styles.formTitle}>Rejoignez-nous</h1>
            <p className={styles.formSubtitle}>Commencez à gérer vos tickets efficacement.</p>
          </div>
          {error && <div className={styles.errorBanner}>⚠ {error}</div>}
          {success && <div className={styles.successBanner}>✓ Compte créé ! Redirection...</div>}
          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldGroup}>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>Nom complet</label>
                <input className={styles.fieldInput} type="text" placeholder="Ex: Jean Dupont"
                  value={name} onChange={e => { setName(e.target.value); setError('') }} />
              </div>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>Email professionnel</label>
                <input className={styles.fieldInput} type="email" placeholder="nom@entreprise.com"
                  value={email} onChange={e => { setEmail(e.target.value); setError('') }} />
              </div>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>Mot de passe</label>
                <input className={styles.fieldInput} type="password" placeholder="••••••••"
                  value={password} onChange={e => { setPassword(e.target.value); setError('') }} />
                {password.length > 0 && (
                  <div className={styles.strengthBar}>
                    {[1,2,3,4].map(i => (
                      <div key={i} className={styles.strengthSeg} style={{ background: i <= strength ? strengthColor : '#e8e3db' }} />
                    ))}
                  </div>
                )}
                <span className={styles.hint}>Min 8 car. · 1 majuscule · 1 minuscule · 1 chiffre</span>
              </div>
            </div>
            <button type="submit" className={styles.btnPrimary} disabled={loading || success}>
              {loading ? <span className={styles.spinner} /> : <><span>Créer un compte</span><span>→</span></>}
            </button>
          </form>
          <div className={styles.divider}>déjà inscrit ?</div>
          <div className={styles.formFooter}><Link href="/auth/login">Se connecter</Link></div>
        </div>
      </main>
    </div>
  )
}
