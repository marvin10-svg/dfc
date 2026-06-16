
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/login.css'

export default function InvestorSignup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    investmentRange: '',
    investmentType: 'equity',
    experience: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const { name, email, password, confirmPassword } = formData

    if (!name || !email || !password || !confirmPassword) {
      setError('Veuillez remplir tous les champs')
      return
    }

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas')
      return
    }

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères')
      return
    }

    setLoading(true)

    try {
      const result = await register({ name, email, password, type: 'investor' })
      if (result.success) {
        navigate('/dashboard')
      } else {
        setError(result.message || "Erreur lors de l'inscription")
      }
    } catch {
      setError('Erreur de connexion au serveur')
    }
    setLoading(false)
  }

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-brand">
          <div className="auth-brand-content">
            <div className="auth-brand-icon">B</div>
            <h2>Investisseur</h2>
            <p>Rejoignez le cercle des investisseurs qui façonnent l'avenir de l'Afrique</p>
            <div className="auth-brand-features">
              <div className="auth-brand-feature">
                <i className="fas fa-chart-line"></i>
                <span>Accès aux projets exclusifs</span>
              </div>
              <div className="auth-brand-feature">
                <i className="fas fa-percent"></i>
                <span>ROI attractifs jusqu'à 45%</span>
              </div>
              <div className="auth-brand-feature">
                <i className="fas fa-handshake"></i>
                <span>Mise en relation directe</span>
              </div>
              <div className="auth-brand-feature">
                <i className="fas fa-globe-africa"></i>
                <span>Impact sur tout le continent</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="auth-header">
            <h1>Créer un compte investisseur</h1>
            <p>Investissez dans les projets qui vous passionnent</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && (
              <div className="auth-error">
                <i className="fas fa-exclamation-circle"></i>
                {error}
              </div>
            )}

            <div className="form-group">
              <label>Nom complet</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  name="name"
                  placeholder="Jean Dupont"
                  value={formData.name}
                  onChange={handleChange}
                />
                <i className="fas fa-user"></i>
              </div>
            </div>

            <div className="form-group">
              <label>Adresse email</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  name="email"
                  placeholder="investisseur@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
                <i className="fas fa-envelope"></i>
              </div>
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '1rem' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Mot de passe</label>
                <div className="input-wrapper">
                  <input
                    type="password"
                    name="password"
                    placeholder="Au moins 6 caractères"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                  <i className="fas fa-lock"></i>
                </div>
              </div>

              <div className="form-group" style={{ flex: 1 }}>
                <label>Confirmer</label>
                <div className="input-wrapper">
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirmez"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                  <i className="fas fa-lock"></i>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Fourchette d'investissement</label>
              <div className="input-wrapper">
                <select
                  name="investmentRange"
                  value={formData.investmentRange}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.9rem 1rem 0.9rem 2.8rem',
                    background: 'rgba(255,255,255,0.05)',
                    border: '2px solid var(--border)',
                    borderRadius: '12px',
                    color: 'var(--text)',
                    fontSize: '1rem',
                    outline: 'none',
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                    appearance: 'none'
                  }}
                >
                  <option value="">Sélectionnez une fourchette</option>
                  <option value="1000-5000">1 000 € - 5 000 €</option>
                  <option value="5000-25000">5 000 € - 25 000 €</option>
                  <option value="25000-100000">25 000 € - 100 000 €</option>
                  <option value="100000+">100 000 € et plus</option>
                </select>
                <i className="fas fa-coins" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }}></i>
              </div>
            </div>

            <div className="form-group">
              <label>Type d'investissement préféré</label>
              <div className="input-wrapper">
                <select
                  name="investmentType"
                  value={formData.investmentType}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.9rem 1rem 0.9rem 2.8rem',
                    background: 'rgba(255,255,255,0.05)',
                    border: '2px solid var(--border)',
                    borderRadius: '12px',
                    color: 'var(--text)',
                    fontSize: '1rem',
                    outline: 'none',
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                    appearance: 'none'
                  }}
                >
                  <option value="equity">Equity - Prise de participation</option>
                  <option value="royalties">Royalties - Revenus récurrents</option>
                  <option value="loan">Prêt - Remboursement avec intérêts</option>
                  <option value="mix">Mix - Plusieurs types</option>
                </select>
                <i className="fas fa-briefcase" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }}></i>
              </div>
            </div>

            <div className="form-group">
              <label>Expérience en investissement</label>
              <div className="input-wrapper">
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.9rem 1rem 0.9rem 2.8rem',
                    background: 'rgba(255,255,255,0.05)',
                    border: '2px solid var(--border)',
                    borderRadius: '12px',
                    color: 'var(--text)',
                    fontSize: '1rem',
                    outline: 'none',
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                    appearance: 'none'
                  }}
                >
                  <option value="">Sélectionnez votre niveau</option>
                  <option value="debutant">Débutant - Premier investissement</option>
                  <option value="intermediaire">Intermédiaire - Quelques expériences</option>
                  <option value="avance">Avancé - Investisseur régulier</option>
                  <option value="professionnel">Professionnel - Investisseur institutionnel</option>
                </select>
                <i className="fas fa-graduation-cap" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }}></i>
              </div>
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Créer mon compte investisseur'}
            </button>

            <div className="auth-footer" style={{ marginTop: '1.5rem' }}>
              Déjà un compte ? <Link to="/login">Se connecter</Link>
            </div>
            <div className="auth-footer">
              Compte personnel ? <Link to="/signup">Inscription standard</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
