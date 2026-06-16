import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

const categories = [
  { id: 'art', name: 'Art', icon: 'fa-palette', color: '#9D4EDD' },
  { id: 'tech', name: 'Technologie', icon: 'fa-microchip', color: '#4361EE' },
  { id: 'film', name: 'Cinéma', icon: 'fa-film', color: '#F72585' },
  { id: 'food', name: 'Cuisine', icon: 'fa-utensils', color: '#FB5607' },
  { id: 'games', name: 'Jeux', icon: 'fa-gamepad', color: '#4CC9F0' },
  { id: 'music', name: 'Musique', icon: 'fa-music', color: '#7209B7' },
  { id: 'design', name: 'Design', icon: 'fa-pencil-ruler', color: '#FF006E' },
  { id: 'fashion', name: 'Mode', icon: 'fa-tshirt', color: '#8338EC' },
  { id: 'photography', name: 'Photographie', icon: 'fa-camera', color: '#06D6A0' },
  { id: 'education', name: 'Éducation', icon: 'fa-graduation-cap', color: '#118AB2' }
]

const fallbackProjects = [
  {
    id: 1,
    title: "Exposition 'Métamorphoses Urbaines'",
    description: "Exposition immersive d'art contemporain explorant les transformations des villes africaines",
    category: 'art',
    creator: 'Atelier Nubian',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600',
    target: 25000,
    collected: 21850,
    backers: 342,
    daysLeft: 18,
    isFeatured: true,
    isTrending: true
  },
  {
    id: 3,
    title: 'SolarFarm - Panneaux Solaires Intelligents',
    description: "Parc solaire intelligent avec technologie de suivi solaire en Afrique de l'Ouest",
    category: 'tech',
    creator: 'SolarTech Africa',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600',
    target: 150000,
    collected: 128500,
    backers: 456,
    daysLeft: 45,
    isFeatured: true,
    isTrending: true
  },
  {
    id: 12,
    title: "École Numérique Rurale",
    description: "Équipement d'écoles rurales en tablettes et connexion internet",
    category: 'education',
    creator: 'EduTech Africa',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600',
    target: 50000,
    collected: 42500,
    backers: 289,
    daysLeft: 42,
    isFeatured: true,
    isTrending: false
  },
  {
    id: 7,
    title: "Documentaire 'Océans Africains'",
    description: 'Film documentaire sur la biodiversité marine des côtes africaines',
    category: 'film',
    creator: 'Ocean Films',
    image: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=600',
    target: 55000,
    collected: 48900,
    backers: 412,
    daysLeft: 31,
    isFeatured: true,
    isTrending: true
  },
  {
    id: 6,
    title: "Album 'Rhythms of Africa'",
    description: 'Album de world music fusion par des artistes africains émergents',
    category: 'music',
    creator: 'AfroRhythm Collective',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600',
    target: 25000,
    collected: 21800,
    backers: 198,
    daysLeft: 17,
    isFeatured: true,
    isTrending: false
  },
  {
    id: 5,
    title: 'Ferme Urbaine Verticale Dakar',
    description: "Première ferme hydroponique verticale en milieu urbain au Sénégal",
    category: 'food',
    creator: 'Urban Farm Dakar',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600',
    target: 65000,
    collected: 58900,
    backers: 289,
    daysLeft: 22,
    isFeatured: true,
    isTrending: true
  }
]

const fallbackStats = {
  totalRaised: 92000000,
  totalProjects: 1450,
  totalBackers: 125000,
  successRate: 78
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount)
}

export default function HomePage() {
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all')
  const [projects, setProjects] = useState([])
  const [globalStats, setGlobalStats] = useState(fallbackStats)
  const [loading, setLoading] = useState(true)

  const searchQuery = searchParams.get('search') || ''

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setActiveCategory(cat)
  }, [searchParams])

  useEffect(() => {
    async function loadData() {
      try {
        const [projRes, statsRes] = await Promise.all([
          api.projects.list({ limit: 6 }),
          api.projects.stats()
        ])
        if (projRes.success && projRes.data.length > 0) {
          setProjects(projRes.data.map(p => ({
            id: p.id,
            title: p.title,
            description: p.description,
            category: p.category,
            creator: p.creator_name,
            image: `https://images.unsplash.com/photo-${1500000000000 + p.id}?w=600`,
            target: parseFloat(p.target_amount),
            collected: parseFloat(p.collected_amount),
            backers: p.backers_count,
            daysLeft: p.days_left,
            isFeatured: p.is_featured,
            isTrending: p.is_trending
          })))
        } else {
          setProjects(fallbackProjects)
        }
        if (statsRes.success) {
          setGlobalStats({
            totalRaised: parseFloat(statsRes.data.totalRaised) || fallbackStats.totalRaised,
            totalProjects: statsRes.data.totalProjects || fallbackStats.totalProjects,
            totalBackers: statsRes.data.totalBackers || fallbackStats.totalBackers,
            successRate: statsRes.data.successRate || fallbackStats.successRate
          })
        }
      } catch {
        setProjects(fallbackProjects)
      }
      setLoading(false)
    }
    loadData()
  }, [])

  const filteredProjects = projects.filter(p => {
    const matchCategory = activeCategory === 'all' || p.category === activeCategory
    const matchSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCategory && matchSearch
  })

  if (loading) return <LoadingSpinner text="Chargement des projets..." />

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Donnez vie à vos projets <br />
            <span className="gradient-text">avec BANTOU</span>
          </h1>
          <p className="hero-subtitle">
            La première plateforme de financement participatif dédiée à l'innovation africaine.
            Rejoignez des milliers de créateurs et d'investisseurs.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-primary btn-xl">
              <i className="fas fa-rocket"></i>
              Commencer maintenant
            </Link>
            <Link to="/login" className="btn btn-secondary btn-xl">
              <i className="fas fa-play"></i>
              Voir les projets
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-banner">
        <div className="container">
          <div className="stats-banner-content">
            <h2 className="display-2 text-center" style={{ color: 'var(--text)' }}>
              BANTOU en chiffres
            </h2>
            <p className="body-1 text-center" style={{ color: 'var(--text-light)', maxWidth: '600px', margin: '1rem auto 0' }}>
              Une communauté grandissante qui transforme des idées en réalité
            </p>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{formatCurrency(globalStats.totalRaised)}</div>
                <div className="stat-label">Collectés</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{globalStats.totalProjects}</div>
                <div className="stat-label">Projets financés</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{globalStats.totalBackers.toLocaleString('fr-FR')}</div>
                <div className="stat-label">Contributeurs</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{globalStats.successRate}%</div>
                <div className="stat-label">Taux de réussite</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Explorer par catégorie</h2>
              <p className="section-subtitle">Trouvez le projet qui vous correspond</p>
            </div>
          </div>
          <div className="categories-container">
            <button
              className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              <i className="fas fa-th-large"></i>
              Tous
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${cat.id} ${activeCategory === cat.id ? 'active' : ''}`}
                style={{ borderLeftColor: activeCategory === cat.id ? undefined : cat.color }}
                onClick={() => setActiveCategory(cat.id)}
              >
                <i className={`fas ${cat.icon}`}></i>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                {searchQuery ? (
                  <>Résultats pour "{searchQuery}"</>
                ) : (
                  <>Projets populaires</>
                )}
              </h2>
              <p className="section-subtitle">
                {searchQuery
                  ? `${filteredProjects.length} projet(s) trouvé(s)`
                  : 'Découvrez les projets qui cartonnent'}
              </p>
            </div>
            {!searchQuery && (
              <a href="#!" className="view-all" onClick={e => { e.preventDefault(); setActiveCategory('all') }}>
                Voir tout
                <i className="fas fa-arrow-right"></i>
              </a>
            )}
          </div>

          {filteredProjects.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-light)' }}>
              <i className="fas fa-search" style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.3 }}></i>
              <p>Aucun projet trouvé pour cette catégorie</p>
            </div>
          ) : (
            <div className="projects-grid">
              {filteredProjects.map(project => {
                const progress = Math.min((project.collected / project.target) * 100, 100)
                const cat = categories.find(c => c.id === project.category)
                return (
                  <Link to={`/project/${project.id}`} className="project-card" key={project.id}>
                    <div className="project-image" style={{ backgroundImage: `url(${project.image})` }}>
                      <span className="project-category" style={{ borderLeftColor: cat?.color }}>
                        <i className={`fas ${cat?.icon}`}></i>
                        {' '}{cat?.name}
                      </span>
                      <div className="project-loved">
                        <i className="far fa-heart"></i>
                      </div>
                    </div>
                    <div className="project-content">
                      <h3 className="project-title">{project.title}</h3>
                      <div className="project-creator">
                        <i className="fas fa-user"></i>
                        {project.creator}
                      </div>
                      <p className="project-description">{project.description}</p>
                      <div className="project-progress">
                        <div className="progress-info">
                          <span className="progress-amount">{formatCurrency(project.collected)}</span>
                          <span className="progress-percentage">{Math.round(progress)}%</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                        </div>
                      </div>
                      <div className="project-stats">
                        <div className="stat-item">
                          <i className="fas fa-users"></i>
                          {project.backers} contributeurs
                        </div>
                        <div className="stat-item">
                          <i className="fas fa-clock"></i>
                          {project.daysLeft} jours
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2 className="newsletter-title">Restez connecté</h2>
            <p className="newsletter-subtitle">
              Recevez les dernières actualités des projets africains et les opportunités d'investissement
            </p>
            <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
              <input type="email" className="newsletter-input" placeholder="Votre adresse email" required />
              <button type="submit" className="btn btn-primary btn-lg">
                <i className="fas fa-paper-plane"></i>
                S'abonner
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        .categories-container {
          display: flex;
          gap: 0.75rem;
          overflow-x: auto;
          padding-bottom: 0.75rem;
          scrollbar-width: thin;
          scrollbar-color: var(--primary) var(--dark-light);
        }
        .categories-container::-webkit-scrollbar { height: 6px; }
        .categories-container::-webkit-scrollbar-track { background: var(--dark-light); border-radius: 9999px; }
        .categories-container::-webkit-scrollbar-thumb { background: var(--gradient-primary); border-radius: 9999px; }

        .category-btn {
          padding: 0.875rem 1.75rem;
          background: rgba(26, 26, 46, 0.7);
          border: 2px solid var(--border);
          border-radius: 9999px;
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--text-light);
          cursor: pointer;
          transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
          white-space: nowrap;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          backdrop-filter: blur(10px);
          font-family: inherit;
        }
        .category-btn:hover {
          background: rgba(255, 107, 53, 0.1);
          border-color: var(--primary);
          color: var(--primary);
          transform: translateY(-2px);
        }
        .category-btn.active {
          background: var(--gradient-primary);
          color: white;
          border-color: transparent;
          box-shadow: var(--shadow-md);
        }
      `}</style>
    </div>
  )
}
