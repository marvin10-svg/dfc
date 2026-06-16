import { useState, useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import '../styles/dashboard.css'

export default function Dashboard() {
  const { user, loading } = useAuth()
  const [dashboardData, setDashboardData] = useState(null)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    if (user) {
      api.auth.dashboard()
        .then(data => {
          if (data.success) setDashboardData(data.stats || data)
        })
        .catch(() => setDashboardData(null))
        .finally(() => setFetching(false))
    } else {
      setFetching(false)
    }
  }, [user])

  if (loading || fetching) {
    return (
      <div className="dashboard-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <LoadingSpinner />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const stats = [
    { value: dashboardData?.projects ?? '0', label: 'Projets créés' },
    { value: dashboardData?.donationsTotal ? `${parseFloat(dashboardData.donationsTotal).toLocaleString('fr-FR')} €` : '0 €', label: 'Montant collecté' },
    { value: dashboardData?.donations ?? '0', label: 'Dons effectués' },
    { value: dashboardData?.investments ?? '0', label: 'Investissements' }
  ]

  const statusLabels = { pending: 'En attente', completed: 'Terminé', failed: 'Échoué' }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="container">
          <div className="profile-card">
            <div className="profile-avatar">
              {user.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="profile-info">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="dashboard-stats">
          {stats.map((stat, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-card-value">{stat.value}</div>
              <div className="stat-card-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="dashboard-section">
          <h2>Activité récente</h2>
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Projet</th>
                <th>Montant</th>
                <th>Date</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((item, i) => (
                <tr key={i}>
                  <td>{item.project || item.name}</td>
                  <td>{item.amount ? `${parseInt(item.amount).toLocaleString('fr-FR')} €` : '-'}</td>
                  <td>{item.date ? new Date(item.date).toLocaleDateString('fr-FR') : '-'}</td>
                  <td>
                    <span className={`status-badge ${item.status}`}>
                      {statusLabels[item.status] || item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="dashboard-actions">
          <Link to="/create-project" className="btn btn-primary">
            <i className="fas fa-plus"></i>
            Créer un projet
          </Link>
          <Link to="/" className="btn btn-outline">
            <i className="fas fa-search"></i>
            Explorer les projets
          </Link>
        </div>
      </div>
    </div>
  )
}
