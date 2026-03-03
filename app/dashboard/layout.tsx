'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import Topbar from '@/components/layout/Topbar'
import styles from './layout.module.css'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(true)

    return (
        <div className={`${styles.layout} ${sidebarOpen ? styles.sidebarOpen : styles.sidebarCollapsed}`}>
            <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
            <div className={styles.mainWrapper}>
                <Topbar />
                <main className={styles.content}>
                    {children}
                </main>
            </div>
        </div>
    )
}
