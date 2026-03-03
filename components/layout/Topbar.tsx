'use client'

import React, { useEffect, useState } from 'react'
import styles from './topbar.module.css'

export default function Topbar() {
    const [user, setUser] = useState<any>(null)

    useEffect(() => {
        fetch('/api/auth/me')
            .then(res => res.json())
            .then(data => {
                if (data.success) setUser(data.data.user)
            })
            .catch(() => { })
    }, [])

    return (
        <header className={styles.topbar}>
            <div className={styles.search}>
                <div className={styles.searchIcon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </div>
                <input type="text" placeholder="Rechercher..." className={styles.searchInput} />
            </div>

            <div className={styles.actions}>
                <button className={styles.actionBtn}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                    <span className={styles.badge}>3</span>
                </button>

                <div className={styles.divider}></div>

                <div className={styles.profile}>
                    <div className={styles.profileInfo}>
                        <span className={styles.profileName}>{user?.name || 'Chargement...'}</span>
                        <span className={styles.profileRole}>{user?.role || 'Utilisateur'}</span>
                    </div>
                    <div className={styles.avatar}>
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                </div>
            </div>
        </header>
    )
}
