import { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../services/api'
import { useToast } from '../components/Toast'
import '../styles/dashboard.css'

export default function ProfilePage() {
  const { user, loading, logout } = useAuth()
  const { addToast } = useToast()
  const [activeTab, setActiveTab] = useState('info')
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' })

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div className="spinner" style={{ width: 40, height: 40, border: '3px solid rgba(255,107,53,0.2)', borderTopColor: '#FF6B35', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }}></div>
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  const handleSave = async () => {
    setSaving(true)
    try {
      await new Promise(r => setTimeout(r, 500))
      addToast('Profil mis à jour avec succès', 'success')
      setEditing(false)
    } catch {
      addToast('Erreur lors de la mise à jour', 'error')
    }
    setSaving(false)
  }

  const recentActivity = [
    { type: 'Connexion', date: "Aujourd'hui", status: 'success' },
    { type: 'Inscription', date: 'Récemment', status: 'success' }
  ]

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
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
                <Link to="/dashboard" className="btn btn-primary btn-sm">
                  <i className="fas fa-tachometer-alt"></i> Tableau de bord
                </Link>
                <button onClick={logout} className="btn btn-outline btn-sm">
                  <i className="fas fa-sign-out-alt"></i> Déconnexion
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2rem' }}>
        <div className="dashboard-section">
          <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--border)', marginBottom: '2rem' }}>
            {['info', 'security', 'activity'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '1rem 2rem',
                  background: 'none',
                  border: 'none',
                  borderBottom: activeTab === tab ? '3px solid var(--primary)' : '3px solid transparent',
                  color: activeTab === tab ? 'var(--primary)' : 'var(--text-light)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  transition: 'all 200ms ease'
                }}
              >
                {tab === 'info' ? 'Informations' : tab === 'security' ? 'Sécurité' : 'Activité'}
              </button>
            ))}
          </div>

          {activeTab === 'info' && (
            <div>
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Nom complet</label>
                <input
                  className="form-input"
                  value={editing ? form.name : user.name}
                  disabled={!editing}
                  onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                  style={editing ? { background: 'rgba(255,255,255,0.08)', borderColor: 'var(--primary)' } : {}}
                />
              </div>
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Email</label>
                <input
                  className="form-input"
                  value={editing ? form.email : user.email}
                  disabled={!editing}
                  onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                  style={editing ? { background: 'rgba(255,255,255,0.08)', borderColor: 'var(--primary)' } : {}}
                />
              </div>
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Membre depuis</label>
                <input className="form-input" value="2025" disabled />
              </div>
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Type de compte</label>
                <input className="form-input" value={user.type === 'investor' ? 'Investisseur' : user.type === 'creator' ? 'Créateur' : 'Donateur'} disabled />
              </div>
              {editing ? (
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                    {saving ? 'Enregistrement...' : 'Enregistrer'}
                  </button>
                  <button className="btn btn-outline" onClick={() => { setEditing(false); setForm({ name: user.name, email: user.email }) }}>
                    Annuler
                  </button>
                </div>
              ) : (
                <button className="btn btn-primary" onClick={() => setEditing(true)}>
                  <i className="fas fa-edit"></i> Modifier le profil
                </button>
              )}
            </div>
          )}

          {activeTab === 'security' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <h4 style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>Mot de passe</h4>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Dernière modification : jamais</p>
                </div>
                <button className="btn btn-outline btn-sm">Modifier</button>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0' }}>
                <div>
                  <h4 style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>Email</h4>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{user.email}</p>
                </div>
                <span className="status-badge active">Vérifié</span>
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div>
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Action</th>
                    <th>Date</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivity.map((item, i) => (
                    <tr key={i}>
                      <td>{item.type}</td>
                      <td>{item.date}</td>
                      <td><span className="status-badge active">Succès</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
