'use client'

import React, { useEffect, useState } from 'react'
import KPICard from '@/components/dashboard/KPICard'
import RecentTickets from '@/components/dashboard/RecentTickets'
import WorkloadWidget from '@/components/dashboard/WorkloadWidget'
import styles from './page-content.module.css'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.success) setUser(data.data.user)
      })
      .catch(() => { })
  }, [])

  const kpis = [
    {
      label: 'Tickets en cours', value: '12', trend: '+20%', trendType: 'up' as const, color: 'blue', icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 17.5a2.5 2.5 0 0 1 2.5-2.5h15a2.5 2.5 0 0 1 2.5 2.5V21h-20v-3.5z"></path><path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5V10h-20V6.5z"></path></svg>
      )
    },
    {
      label: 'Factures impayées', value: '3', trend: '-5%', trendType: 'down' as const, color: 'orange', icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
      )
    },
    {
      label: 'Temps total (Mois)', value: '142h', trend: '+12%', trendType: 'up' as const, color: 'purple', icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
      )
    },
    {
      label: 'Satisfaction Client', value: '98%', trend: '+2%', trendType: 'up' as const, color: 'green', icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
      )
    },
  ]

  return (
    <div className={styles.dashboardContainer}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Tableau de bord</h1>
          <p className={styles.welcomeMsg}>
            Bonjour, <span className={styles.userName}>{user?.name || 'Utilisateur'}</span>. Voici un aperçu de vos activités.
          </p>
        </div>
        <button className={styles.quickActionBtn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Nouveau Ticket
        </button>
      </header>

      <section className={styles.kpiGrid}>
        {kpis.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </section>

      <section className={styles.mainContentGrid}>
        <div className={styles.leftColumn}>
          <RecentTickets />
        </div>
        <div className={styles.rightColumn}>
          <WorkloadWidget />
        </div>
      </section>
    </div>
  )
}
