import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/login.css'

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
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
      const result = await register({ name, email, password })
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
            <h2>BANTOU</h2>
            <p>Rejoignez une communauté de passionnés</p>
            <div className="auth-brand-features">
              <div className="auth-brand-feature">
                <i className="fas fa-hand-holding-heart"></i>
                <span>Créez vos projets</span>
              </div>
              <div className="auth-brand-feature">
                <i className="fas fa-users"></i>
                <span>Collaborez avec des créateurs</span>
              </div>
              <div className="auth-brand-feature">
                <i className="fas fa-globe-africa"></i>
                <span>Impact sur toute l'Afrique</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="auth-header">
            <h1>Créer un compte</h1>
            <p>Rejoignez l'aventure BANTOU</p>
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
                  placeholder="exemple@email.com"
                  value={formData.email}
                  onChange={handleChange}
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
                  name="password"
                  placeholder="Au moins 6 caractères"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <i className="fas fa-lock"></i>
              </div>
            </div>

            <div className="form-group">
              <label>Confirmer le mot de passe</label>
              <div className="input-wrapper">
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirmez votre mot de passe"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <i className="fas fa-lock"></i>
              </div>
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Créer mon compte'}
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
              Déjà un compte ? <Link to="/login">Se connecter</Link>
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
