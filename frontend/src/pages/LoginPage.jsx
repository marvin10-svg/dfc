import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/login.css'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!email || !password) {
      setError('Veuillez remplir tous les champs')
      setLoading(false)
      return
    }

    try {
      const result = await login(email, password)
      if (result.success) {
        navigate('/dashboard')
      } else {
        setError(result.message || 'Email ou mot de passe incorrect')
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
            <h2>BANTOU</h2>
            <p>L'innovation africaine au service du monde</p>
            <div className="auth-brand-features">
              <div className="auth-brand-feature">
                <i className="fas fa-shield-alt"></i>
                <span>Connexion sécurisée</span>
              </div>
              <div className="auth-brand-feature">
                <i className="fas fa-rocket"></i>
                <span>Accès à tous vos projets</span>
              </div>
              <div className="auth-brand-feature">
                <i className="fas fa-chart-line"></i>
                <span>Suivi en temps réel</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="auth-header">
            <h1>Content de vous revoir</h1>
            <p>Connectez-vous pour continuer</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && (
              <div className="auth-error">
                <i className="fas fa-exclamation-circle"></i>
                {error}
              </div>
            )}

            <div className="form-group">
              <label>Adresse email</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  placeholder="exemple@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
                <i className="fas fa-envelope"></i>
              </div>
            </div>

            <div className="form-group">
              <label>Mot de passe</label>
              <div className="input-wrapper">
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <i className="fas fa-lock"></i>
              </div>
            </div>

            <div className="form-options">
              <label>
                <input type="checkbox" defaultChecked />
                Se souvenir de moi
              </label>
              <a href="#">Mot de passe oublié ?</a>
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Se connecter'}
            </button>

            <div className="auth-divider">ou continuer avec</div>

            <div className="social-buttons">
              <button type="button" className="social-btn">
                <i className="fab fa-google"></i> Google
              </button>
              <button type="button" className="social-btn">
                <i className="fab fa-apple"></i> Apple
              </button>
            </div>

            <div className="auth-footer">
              Pas encore de compte ? <Link to="/signup">S'inscrire</Link>
            </div>
            <div className="auth-footer">
              Vous êtes investisseur ? <Link to="/investor-signup">Compte investisseur</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
