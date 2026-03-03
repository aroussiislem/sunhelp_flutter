'use client'

import React, { useEffect, useState } from 'react'
import styles from './dashboard-components.module.css'

export default function WorkloadWidget() {
    const [user, setUser] = useState<any>(null)

    useEffect(() => {
        fetch('/api/auth/me')
            .then(res => res.json())
            .then(data => {
                if (data.success) setUser(data.data.user)
            })
            .catch(() => { })
    }, [])

    const isAdmin = user?.role === 'ADMIN'

    return (
        <div className={`${styles.widget} ${styles.widgetGradient}`}>
            {isAdmin ? (
                <>
                    <h2 className={styles.widgetTitle}>Charge de travail</h2>
                    <div className={styles.widgetContent}>
                        <div className={styles.metaItem}>
                            <span>Tickets en cours</span>
                            <span className={styles.metaValue}>8 / 12</span>
                        </div>
                        <div className={styles.progressBar}>
                            <div className={styles.progressFill} style={{ width: '66%' }}></div>
                        </div>
                        <div className={styles.metaItem}>
                            <span>Temps passé ce mois</span>
                            <span className={styles.metaValue}>124h</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span>Objectif mensuel</span>
                            <span className={styles.metaValue}>160h</span>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <h2 className={styles.widgetTitle}>Abonnement & Statut</h2>
                    <div className={styles.widgetContent}>
                        <div className={styles.metaItem}>
                            <span>Plan Actuel</span>
                            <span className={styles.metaValue}>PREMIUM</span>
                        </div>
                        <div className={styles.progressBar}>
                            <div className={styles.progressFill} style={{ width: '85%' }}></div>
                        </div>
                        <div className={styles.metaItem}>
                            <span>Utilisation Stockage</span>
                            <span className={styles.metaValue}>85%</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span>Prochaine Facture</span>
                            <span className={styles.metaValue}>15 Mars 2026</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span>Statut Compte</span>
                            <span className={styles.metaValue} style={{ color: 'var(--accent-green)' }}>ACTIF</span>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
