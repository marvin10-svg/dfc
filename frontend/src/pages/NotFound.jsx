import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <div>
        <div style={{
          fontSize: '8rem',
          fontWeight: 900,
          background: 'var(--gradient-primary)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1,
          marginBottom: '1rem'
        }}>
          404
        </div>
        <h1 style={{ fontSize: '2rem', color: 'var(--text)', marginBottom: '1rem' }}>
          Page introuvable
        </h1>
        <p style={{ color: 'var(--text-light)', fontSize: '1.125rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
          Désolé, la page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary btn-lg">
            <i className="fas fa-home"></i> Accueil
          </Link>
          <Link to="/login" className="btn btn-outline btn-lg">
            <i className="fas fa-sign-in-alt"></i> Connexion
          </Link>
        </div>
      </div>
    </div>
  )
}
