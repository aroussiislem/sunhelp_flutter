'use client'

import React from 'react'
import styles from './dashboard-components.module.css'

interface KPICardProps {
    label: string
    value: string | number
    trend?: string
    trendType?: 'up' | 'down' | 'neutral'
    icon: React.ReactNode
    color?: string
}

export default function KPICard({ label, value, trend, trendType = 'neutral', icon, color }: KPICardProps) {
    return (
        <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
                <div className={`${styles.kpiIcon} ${color ? styles[color] : ''}`}>
                    {icon}
                </div>
                {trend && (
                    <div className={`${styles.kpiTrend} ${styles[trendType]}`}>
                        {trend}
                    </div>
                )}
            </div>
            <div className={styles.kpiContent}>
                <h3 className={styles.kpiLabel}>{label}</h3>
                <p className={styles.kpiValue}>{value}</p>
            </div>
        </div>
    )
}
