'use client'

import React from 'react'
import styles from './dashboard-components.module.css'

const mockTickets = [
    { id: 'T-1001', title: 'Problème de connexion VPN', client: 'Alpha Corp', status: 'IN_PROGRESS', priority: 'HIGH' },
    { id: 'T-1002', title: 'Erreur 500 sur facturation', client: 'Beta Soft', status: 'OPEN', priority: 'URGENT' },
    { id: 'T-1003', title: 'Mise à jour SSL', client: 'Gamma Inc', status: 'CLOSED', priority: 'LOW' },
    { id: 'T-1004', title: 'Demande de devis', client: 'Delta SARL', status: 'OPEN', priority: 'MEDIUM' },
    { id: 'T-1005', title: 'Déploiement production', client: 'Epsilon SAS', status: 'IN_PROGRESS', priority: 'HIGH' },
]

export default function RecentTickets() {
    return (
        <div className={styles.tableContainer}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Tickets Récents</h2>
                <a href="/dashboard/tickets" className={styles.viewAll}>Voir tout →</a>
            </div>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Titre</th>
                        <th>Client</th>
                        <th>Statut</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {mockTickets.map((ticket) => (
                        <tr key={ticket.id}>
                            <td className={styles.ticketId}>{ticket.id}</td>
                            <td className={styles.ticketTitle}>{ticket.title}</td>
                            <td className={styles.ticketClient}>{ticket.client}</td>
                            <td>
                                <span className={`${styles.statusBadge} ${ticket.status === 'OPEN' ? styles['status-open'] : ticket.status === 'IN_PROGRESS' ? styles['status-progress'] : styles['status-closed']}`}>
                                    {ticket.status === 'OPEN' ? 'Ouvert' : ticket.status === 'IN_PROGRESS' ? 'En cours' : 'Terminé'}
                                </span>
                            </td>
                            <td>
                                <button className={styles.viewBtn}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
