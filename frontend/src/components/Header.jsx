import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/header.css'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      navigate('/?search=' + encodeURIComponent(searchTerm.trim()))
      setSearchTerm('')
    }
  }

  return (
    <header className="header">
      <div className="header-container container-wide">
        <Link to="/" className="logo">
          <div className="logo-icon">B</div>
          <span className="logo-text">BANTOU</span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Accueil</Link>
          <Link to="/?category=art" className="nav-link" onClick={() => setMenuOpen(false)}>Art</Link>
          <Link to="/?category=tech" className="nav-link" onClick={() => setMenuOpen(false)}>Tech</Link>
          <Link to="/?category=film" className="nav-link" onClick={() => setMenuOpen(false)}>Cinéma</Link>
          <Link to="/?category=music" className="nav-link" onClick={() => setMenuOpen(false)}>Musique</Link>
          {user && (
            <Link to="/create-project" className="nav-link" onClick={() => setMenuOpen(false)}>
              <i className="fas fa-plus"></i> Créer un projet
            </Link>
          )}
        </nav>

        <form className="search-container" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Rechercher un projet..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="fas fa-search search-icon"></i>
        </form>

        <div className="header-actions">
          {user ? (
            <>
              <Link to="/create-project" className="btn btn-primary btn-sm desktop-only">
                <i className="fas fa-plus"></i>
                Créer
              </Link>
              <Link to="/dashboard" className="btn btn-secondary btn-sm desktop-only">
                <i className="fas fa-user"></i>
                {user.name}
              </Link>
              <Link to="/profile" className="btn btn-outline btn-sm btn-icon">
                <i className="fas fa-cog"></i>
              </Link>
              <button onClick={handleLogout} className="btn btn-outline btn-sm btn-icon">
                <i className="fas fa-sign-out-alt"></i>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm desktop-only">
                <i className="fas fa-sign-in-alt"></i>
                Connexion
              </Link>
              <Link to="/investor-signup" className="btn btn-outline btn-sm desktop-only" style={{ marginRight: '0.5rem' }}>
                <i className="fas fa-chart-line"></i>
                Investir
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                <i className="fas fa-user-plus"></i>
                <span className="desktop-only">Inscription</span>
              </Link>
            </>
          )}

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>
    </header>
  )
}
