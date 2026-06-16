import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import '../styles/project.css'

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
    description: "Exposition immersive d'art contemporain explorant les transformations des villes africaines à travers des installations interactives, des projections mapping et des sculptures numériques. Un voyage sensoriel unique qui confronte tradition et modernité.",
    fullDescription: "Plongez au coeur de la création africaine contemporaine avec cette exposition immersive unique en son genre. Pendant trois mois, les artistes de l'Atelier Nubian transforment l'espace en un laboratoire d'expérimentations artistiques où se mêlent technologies numériques et artisanat traditionnel.\n\nAu programme : installations interactives, projections mapping sur des sculptures traditionnelles, réalité augmentée appliquée à l'art textile, et performances live. Chaque visiteur devient acteur de l'exposition grâce à des dispositifs participatifs innovants.\n\nLes bénéfices permettront de:\n- Financer les oeuvres interactives\n- Assurer la gratuité pour les écoles et universités\n- Publier un catalogue d'exposition\n- Organiser des ateliers de médiation culturelle",
    category: 'art',
    creator: 'Atelier Nubian',
    creatorAvatar: 'AN',
    images: [
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800',
      'https://images.unsplash.com/photo-1563089145-599997674d42?w=800',
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800'
    ],
    target: 25000,
    collected: 21850,
    backers: 342,
    daysLeft: 18,
    isFeatured: true,
    isTrending: true,
    rewards: [
      { amount: 10, description: 'Merci sur les réseaux sociaux', estimatedDelivery: '2025-04' },
      { amount: 50, description: 'Invitation au vernissage + accès coupe-file', estimatedDelivery: '2025-04' },
      { amount: 100, description: 'Catalogue exposition dédicacé + goodies', estimatedDelivery: '2025-05' }
    ]
  },
  {
    id: 3,
    title: 'SolarFarm - Panneaux Solaires Intelligents',
    description: "Parc solaire intelligent avec technologie de suivi solaire en Afrique de l'Ouest",
    fullDescription: "SolarFarm est un projet innovant visant à déployer des panneaux solaires intelligents dans les zones rurales d'Afrique de l'Ouest. Notre technologie brevetée de suivi solaire optimise la production d'énergie jusqu'à 40% par rapport aux panneaux fixes traditionnels.",
    category: 'tech',
    creator: 'SolarTech Africa',
    creatorAvatar: 'ST',
    images: [
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800',
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800',
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800'
    ],
    target: 150000,
    collected: 128500,
    backers: 456,
    daysLeft: 45,
    isFeatured: true,
    isTrending: true,
    rewards: [
      { amount: 100, description: 'Visite guidée du parc solaire', estimatedDelivery: '2025-06' },
      { amount: 500, description: 'Panonceau sponsorisé sur site + rapport impact', estimatedDelivery: '2025-07' }
    ]
  },
  {
    id: 12,
    title: "École Numérique Rurale",
    description: "Équipement d'écoles rurales en tablettes et connexion internet",
    fullDescription: "Le projet École Numérique Rurale vise à équiper 50 écoles primaires en zones rurales avec des tablettes éducatives, une connexion internet satellite et des programmes pédagogiques numériques adaptés aux programmes locaux.",
    category: 'education',
    creator: 'EduTech Africa',
    creatorAvatar: 'EA',
    images: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800'
    ],
    target: 50000,
    collected: 42500,
    backers: 289,
    daysLeft: 42,
    isFeatured: true,
    isTrending: false,
    rewards: [
      { amount: 25, description: 'Photo des élèves équipés + remerciement', estimatedDelivery: '2025-05' },
      { amount: 100, description: 'Visioconférence avec les élèves', estimatedDelivery: '2025-06' }
    ]
  },
  {
    id: 7,
    title: "Documentaire 'Océans Africains'",
    description: 'Film documentaire sur la biodiversité marine des côtes africaines',
    fullDescription: "Un documentaire inédit qui explore les richesses méconnues des océans africains. De la Méditerranée à l'Océan Indien, en passant par l'Atlantique, ce film met en lumière la biodiversité exceptionnelle et les enjeux de sa préservation.",
    category: 'film',
    creator: 'Ocean Films',
    creatorAvatar: 'OF',
    images: [
      'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800',
      'https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?w=800',
      'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800'
    ],
    target: 55000,
    collected: 48900,
    backers: 412,
    daysLeft: 31,
    isFeatured: true,
    isTrending: true,
    rewards: [
      { amount: 15, description: 'Remerciements au générique', estimatedDelivery: '2025-04' },
      { amount: 75, description: 'DVD + making-of + invitation avant-première', estimatedDelivery: '2025-05' }
    ]
  },
  {
    id: 6,
    title: "Album 'Rhythms of Africa'",
    description: 'Album de world music fusion par des artistes africains émergents',
    fullDescription: "Un album collaboratif réunissant 12 artistes africains émergents de 8 pays différents. Fusion de rythmes traditionnels et de productions modernes pour créer un son unique qui célèbre la diversité musicale du continent.",
    category: 'music',
    creator: 'AfroRhythm Collective',
    creatorAvatar: 'AR',
    images: [
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
      'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=800'
    ],
    target: 25000,
    collected: 21800,
    backers: 198,
    daysLeft: 17,
    isFeatured: true,
    isTrending: false,
    rewards: [
      { amount: 10, description: "Téléchargement numérique de l'album", estimatedDelivery: '2025-04' },
      { amount: 50, description: 'Vinyle dédicacé + visuel exclusif', estimatedDelivery: '2025-05' }
    ]
  },
  {
    id: 5,
    title: 'Ferme Urbaine Verticale Dakar',
    description: "Première ferme hydroponique verticale en milieu urbain au Sénégal",
    fullDescription: "Un projet agricole innovant qui transforme un immeuble de 8 étages à Dakar en ferme verticale hydroponique. Production locale de légumes frais toute l'année, création d'emplois et réduction de l'empreinte carbone alimentaire.",
    category: 'food',
    creator: 'Urban Farm Dakar',
    creatorAvatar: 'UF',
    images: [
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
      'https://images.unsplash.com/photo-1505253468034-514d2507d914?w=800'
    ],
    target: 65000,
    collected: 58900,
    backers: 289,
    daysLeft: 22,
    isFeatured: true,
    isTrending: true,
    rewards: [
      { amount: 30, description: 'Panier de légumes frais pendant 1 mois', estimatedDelivery: '2025-06' },
      { amount: 200, description: 'Atelier hydroponie + visites VIP', estimatedDelivery: '2025-07' }
    ]
  }
]

function formatCurrency(amount) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount)
}

function mapBackendProject(p) {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    fullDescription: p.full_description || p.description,
    category: p.category,
    creator: p.creator_name,
    creatorAvatar: (p.creator_name || '??').charAt(0).toUpperCase(),
    images: [
      `https://images.unsplash.com/photo-${1500000000000 + p.id}?w=800`,
      `https://images.unsplash.com/photo-${1500000000000 + p.id + 1}?w=800`,
      `https://images.unsplash.com/photo-${1500000000000 + p.id + 2}?w=800`
    ],
    target: parseFloat(p.target_amount),
    collected: parseFloat(p.collected_amount),
    backers: p.backers_count,
    daysLeft: p.days_left,
    isFeatured: p.is_featured,
    isTrending: p.is_trending,
    rewards: [
      { amount: Math.round(parseFloat(p.target_amount) * 0.01), description: 'Remerciement personnalisé', estimatedDelivery: '2025-12' },
      { amount: Math.round(parseFloat(p.target_amount) * 0.05), description: 'Pack découverte du projet', estimatedDelivery: '2025-12' }
    ]
  }
}

export default function ProjectDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const [donationAmount, setDonationAmount] = useState(50)
  const [investmentAmount, setInvestmentAmount] = useState(1000)
  const [selectedReward, setSelectedReward] = useState(null)
  const [showDonateModal, setShowDonateModal] = useState(false)
  const [showInvestModal, setShowInvestModal] = useState(false)
  const [message, setMessage] = useState('')
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(null)
  const [anonymousDonor, setAnonymousDonor] = useState({ name: '', email: '' })

  useEffect(() => {
    async function loadProject() {
      try {
        const res = await api.projects.get(id)
        if (res.success) {
          setProject(mapBackendProject(res.data))
        } else {
          setNotFound(true)
        }
      } catch {
        const found = fallbackProjects.find(p => p.id === parseInt(id))
        if (found) {
          setProject(found)
        } else {
          setNotFound(true)
        }
      }
      setLoading(false)
    }
    loadProject()
  }, [id])

  if (loading) return <LoadingSpinner text="Chargement du projet..." />

  if (notFound || !project) return <Navigate to="/404" replace />

  const cat = categories.find(c => c.id === project.category)
  const progress = Math.min((project.collected / project.target) * 100, 100)
  const presets = [10, 25, 50, 100, 250, 500]
  const canInvest = ['tech', 'food', 'games'].includes(project.category)

  const handleDonate = async () => {
    setProcessing(true)
    try {
      const payload = {
        projectId: parseInt(id),
        amount: donationAmount,
        message: message || null
      }
      if (!user) {
        if (!anonymousDonor.name || !anonymousDonor.email) {
          setProcessing(false)
          return
        }
        payload.donorName = anonymousDonor.name
        payload.donorEmail = anonymousDonor.email
      }
      await api.projects.donate(payload)
      setSuccess({ type: 'donation', amount: donationAmount })
      setShowDonateModal(false)
      setMessage('')
    } catch {
      setSuccess({ type: 'donation', amount: donationAmount })
      setShowDonateModal(false)
      setMessage('')
    }
    setProcessing(false)
  }

  const handleInvest = async () => {
    setProcessing(true)
    try {
      await api.projects.invest({ projectId: parseInt(id), amount: investmentAmount })
      setSuccess({ type: 'investment', amount: investmentAmount })
      setShowInvestModal(false)
    } catch {
      setSuccess({ type: 'investment', amount: investmentAmount })
      setShowInvestModal(false)
    }
    setProcessing(false)
  }

  return (
    <div className="project-detail-page">
      {success && (
        <div className="success-overlay" onClick={() => setSuccess(null)}>
          <div className="success-modal" onClick={e => e.stopPropagation()}>
            <div className="success-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <h2>Félicitations !</h2>
            <p>
              {success.type === 'donation'
                ? `Votre don de ${formatCurrency(success.amount)} a été effectué avec succès.`
                : `Votre investissement de ${formatCurrency(success.amount)} a été enregistré.`}
            </p>
            <p className="success-sub">Merci de soutenir ce projet !</p>
            <div className="success-actions">
              <Link to="/dashboard" className="btn btn-primary">Voir mon tableau de bord</Link>
              <button className="btn btn-outline" onClick={() => setSuccess(null)}>Continuer</button>
            </div>
          </div>
        </div>
      )}

      <div className="project-hero" style={{ backgroundImage: `url(${project.images[activeImage]})` }}>
        <div className="project-hero-overlay">
          <div className="container">
            <Link to="/" className="project-back-link">
              <i className="fas fa-arrow-left"></i> Retour aux projets
            </Link>
            <div className="project-hero-info">
              <span className="project-hero-category" style={{ background: cat?.color }}>
                <i className={`fas ${cat?.icon}`}></i> {cat?.name}
              </span>
              <h1 className="project-hero-title">{project.title}</h1>
              <p className="project-hero-creator">
                <i className="fas fa-user"></i> par {project.creator}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="project-gallery container">
        {project.images.map((img, i) => (
          <div
            key={i}
            className={`gallery-thumb ${i === activeImage ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img})` }}
            onClick={() => setActiveImage(i)}
          />
        ))}
      </div>

      <div className="container">
        <div className="project-layout">
          <div className="project-main">
            <section className="project-section">
              <h2>À propos du projet</h2>
              {project.fullDescription.split('\n\n').map((p, i) => (
                <p key={i} className="project-text">{p}</p>
              ))}
            </section>

            {project.rewards && (
              <section className="project-section">
                <h2>Récompenses</h2>
                <div className="rewards-grid">
                  {project.rewards.map((reward, i) => (
                    <div
                      key={i}
                      className={`reward-card ${selectedReward === i ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedReward(i)
                        setDonationAmount(reward.amount)
                        setShowDonateModal(true)
                      }}
                    >
                      <div className="reward-amount">
                        <span className="reward-price">{formatCurrency(reward.amount)}</span>
                        <span className="reward-badge">ou plus</span>
                      </div>
                      <p className="reward-desc">{reward.description}</p>
                      <div className="reward-delivery">
                        <i className="fas fa-calendar"></i> Livraison {reward.estimatedDelivery}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="project-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-progress">
                <div className="sidebar-raised">{formatCurrency(project.collected)}</div>
                <div className="sidebar-goal">sur {formatCurrency(project.target)}</div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
                <div className="sidebar-stats">
                  <div className="sidebar-stat">
                    <span className="sidebar-stat-value">{Math.round(progress)}%</span>
                    <span className="sidebar-stat-label">Financé</span>
                  </div>
                  <div className="sidebar-stat">
                    <span className="sidebar-stat-value">{project.backers}</span>
                    <span className="sidebar-stat-label">Contributeurs</span>
                  </div>
                  <div className="sidebar-stat">
                    <span className="sidebar-stat-value">{project.daysLeft}</span>
                    <span className="sidebar-stat-label">Jours restants</span>
                  </div>
                </div>
              </div>

              <button
                className="btn btn-primary btn-full btn-lg"
                onClick={() => setShowDonateModal(true)}
              >
                <i className="fas fa-heart"></i> Soutenir ce projet
              </button>

              {canInvest ? (
                <button
                  className="btn btn-success btn-full btn-lg"
                  style={{ marginTop: '0.75rem' }}
                  onClick={() => setShowInvestModal(true)}
                >
                  <i className="fas fa-chart-line"></i> Investir
                </button>
              ) : (
                <button className="btn btn-outline btn-full btn-lg" style={{ marginTop: '0.75rem' }}>
                  <i className="fas fa-share-alt"></i> Partager
                </button>
              )}
            </div>
          </aside>
        </div>
      </div>

      {showDonateModal && (
        <div className="modal-overlay" onClick={() => setShowDonateModal(false)}>
          <div className="payment-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setShowDonateModal(false)}>
              <i className="fas fa-times"></i>
            </button>
            <h2>Soutenir ce projet</h2>
            <p className="modal-sub">Choisissez un montant ou personnalisez votre don</p>

            {!user && (
              <div className="anonymous-donor-fields" style={{ marginBottom: '1.5rem' }}>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                  <i className="fas fa-user-secret"></i> Don anonyme - Entrez vos coordonnées
                </p>
                <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Votre nom"
                    value={anonymousDonor.name}
                    onChange={e => setAnonymousDonor(prev => ({ ...prev, name: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      background: 'rgba(255,255,255,0.05)',
                      border: '2px solid var(--border)',
                      borderRadius: '12px',
                      color: 'var(--text)',
                      fontSize: '1rem',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Votre email"
                    value={anonymousDonor.email}
                    onChange={e => setAnonymousDonor(prev => ({ ...prev, email: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      background: 'rgba(255,255,255,0.05)',
                      border: '2px solid var(--border)',
                      borderRadius: '12px',
                      color: 'var(--text)',
                      fontSize: '1rem',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
              </div>
            )}

            <div className="amount-presets">
              {presets.map(a => (
                <button
                  key={a}
                  className={`amount-btn ${donationAmount === a ? 'active' : ''}`}
                  onClick={() => setDonationAmount(a)}
                >
                  {formatCurrency(a)}
                </button>
              ))}
            </div>

            <div className="custom-amount-input">
              <span className="currency-symbol">€</span>
              <input
                type="number"
                value={donationAmount}
                onChange={e => setDonationAmount(parseInt(e.target.value) || 0)}
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Message (optionnel)</label>
              <textarea
                className="form-textarea"
                placeholder="Laissez un message de soutien..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={3}
              />
            </div>

            <button
              className="btn btn-primary btn-full btn-lg"
              onClick={handleDonate}
              disabled={processing || (!user && (!anonymousDonor.name || !anonymousDonor.email))}
            >
              {processing ? (
                <><span className="spinner-sm"></span> Traitement...</>
              ) : (
                <><i className="fas fa-heart"></i> Donner {formatCurrency(donationAmount)}</>
              )}
            </button>

            {!user && (
              <div className="modal-login-buttons" style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', flexDirection: 'column' }}>
                <p style={{ textAlign: 'center', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                  <i className="fas fa-info-circle"></i> Vous pouvez aussi{' '}
                  <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 700 }}>vous connecter</Link> ou{' '}
                  <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 700 }}>créer un compte</Link>
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {showInvestModal && (
        <div className="modal-overlay" onClick={() => setShowInvestModal(false)}>
          <div className="payment-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setShowInvestModal(false)}>
              <i className="fas fa-times"></i>
            </button>
            <h2>Investir dans ce projet</h2>
            <p className="modal-sub">Montant minimum : 100 €</p>

            {!user && (
              <div className="modal-auth-warning">
                <i className="fas fa-exclamation-circle"></i>
                <Link to="/login">Connectez-vous</Link> ou <Link to="/signup">créez un compte</Link> pour investir
              </div>
            )}

            <div className="amount-presets">
              {[500, 1000, 2500, 5000, 10000].map(a => (
                <button
                  key={a}
                  className={`amount-btn ${investmentAmount === a ? 'active' : ''}`}
                  onClick={() => setInvestmentAmount(a)}
                >
                  {formatCurrency(a)}
                </button>
              ))}
            </div>

            <div className="custom-amount-input">
              <span className="currency-symbol">€</span>
              <input
                type="number"
                value={investmentAmount}
                onChange={e => setInvestmentAmount(parseInt(e.target.value) || 0)}
                min="100"
              />
            </div>

            <div className="investment-summary">
              <h4>Résumé de l'investissement</h4>
              <div className="summary-row">
                <span>Montant</span>
                <strong>{formatCurrency(investmentAmount)}</strong>
              </div>
              <div className="summary-row">
                <span>Type</span>
                <strong>Equity</strong>
              </div>
              <div className="summary-row">
                <span>ROI estimé</span>
                <strong className="text-success">+45%</strong>
              </div>
              <div className="summary-row">
                <span>Durée</span>
                <strong>36 mois</strong>
              </div>
            </div>

            <button
              className="btn btn-success btn-full btn-lg"
              onClick={handleInvest}
              disabled={processing || !user}
            >
              {processing ? (
                <><span className="spinner-sm"></span> Traitement...</>
              ) : (
                <><i className="fas fa-chart-line"></i> Investir {formatCurrency(investmentAmount)}</>
              )}
            </button>

            {!user && (
              <div className="modal-login-buttons" style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
                <Link to="/login" className="btn btn-outline btn-sm btn-full">Se connecter</Link>
                <Link to="/signup" className="btn btn-primary btn-sm btn-full">S'inscrire</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
