import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../services/api'
import { useToast } from '../components/Toast'
import '../styles/createProject.css'

const categories = [
  { id: 'art', name: 'Art', icon: 'fa-palette', color: '#9D4EDD' },
  { id: 'tech', name: 'Technologie', icon: 'fa-microchip', color: '#4361EE' },
  { id: 'film', name: 'Cinéma', icon: 'fa-film', color: '#F72585' },
  { id: 'food', name: 'Cuisine', icon: 'fa-utensils', color: '#FB5607' },
  { id: 'games', name: 'Jeux', icon: 'fa-gamepad', color: '#4CC9F0' },
  { id: 'music', name: 'Musique', icon: 'fa-music', color: '#7209B7' },
  { id: 'design', name: 'Design', icon: 'fa-pencil-ruler', color: '#FF006E' },
  { id: 'fashion', name: 'Mode', icon: 'fa-tshirt', color: '#8338EC' },
  { id: 'education', name: 'Éducation', icon: 'fa-graduation-cap', color: '#118AB2' }
]

export default function CreateProject() {
  const { user, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const { addToast } = useToast()

  const [form, setForm] = useState({
    title: '',
    description: '',
    fullDescription: '',
    category: 'art',
    targetAmount: '',
    daysLeft: '30',
    image: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  if (authLoading) return null
  if (!user) {
    navigate('/login')
    return null
  }

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Le titre est requis'
    if (form.title.length < 5) errs.title = 'Le titre doit faire au moins 5 caractères'
    if (!form.description.trim()) errs.description = 'La description est requise'
    if (!form.targetAmount || parseInt(form.targetAmount) < 100) errs.targetAmount = 'Le montant minimum est de 100 €'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    try {
      const res = await api.projects.create({
        title: form.title,
        description: form.description,
        category: form.category,
        target_amount: parseInt(form.targetAmount),
        days_left: parseInt(form.daysLeft)
      })
      if (res.success) {
        addToast('Projet créé avec succès !', 'success')
        navigate(`/project/${res.projectId}`)
      }
    } catch (err) {
      addToast(err.message || 'Erreur lors de la création', 'error')
    }
    setSubmitting(false)
  }

  return (
    <div className="create-project-page">
      <div className="container">
        <div className="create-project-header">
          <h1>Créer un projet</h1>
          <p>Donnez vie à votre idée et trouvez des soutiens</p>
        </div>

        <form className="create-project-form" onSubmit={handleSubmit}>
          <div className="create-form-main">
            <div className="create-form-section">
              <h2>Informations principales</h2>

              <div className="form-group">
                <label className="form-label">Titre du projet</label>
                <input
                  type="text"
                  name="title"
                  className={`form-input ${errors.title ? 'input-error' : ''}`}
                  placeholder="Donnez un nom à votre projet"
                  value={form.title}
                  onChange={handleChange}
                />
                {errors.title && <span className="field-error">{errors.title}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Catégorie</label>
                <div className="category-selector">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`category-option ${form.category === cat.id ? 'active' : ''}`}
                      style={form.category === cat.id ? { background: cat.color, borderColor: cat.color } : { borderLeftColor: cat.color }}
                      onClick={() => setForm(prev => ({ ...prev, category: cat.id }))}
                    >
                      <i className={`fas ${cat.icon}`}></i>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description courte</label>
                <textarea
                  name="description"
                  className={`form-textarea ${errors.description ? 'input-error' : ''}`}
                  placeholder="Résumez votre projet en quelques phrases"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                />
                {errors.description && <span className="field-error">{errors.description}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Description détaillée</label>
                <textarea
                  name="fullDescription"
                  className="form-textarea"
                  placeholder="Expliquez votre projet en détail, votre histoire, vos objectifs..."
                  value={form.fullDescription}
                  onChange={handleChange}
                  rows={8}
                />
              </div>
            </div>

            <div className="create-form-section">
              <h2>Financement</h2>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Objectif de financement (€)</label>
                  <input
                    type="number"
                    name="targetAmount"
                    className={`form-input ${errors.targetAmount ? 'input-error' : ''}`}
                    placeholder="5000"
                    value={form.targetAmount}
                    onChange={handleChange}
                    min="100"
                  />
                  {errors.targetAmount && <span className="field-error">{errors.targetAmount}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Durée (jours)</label>
                  <input
                    type="number"
                    name="daysLeft"
                    className="form-input"
                    value={form.daysLeft}
                    onChange={handleChange}
                    min="7"
                    max="90"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="create-form-sidebar">
            <div className="sidebar-tip-card">
              <h3><i className="fas fa-lightbulb"></i> Conseils</h3>
              <ul>
                <li>Choisissez un titre accrocheur et clair</li>
                <li>Une bonne description augmente vos chances de 40%</li>
                <li>Fixez un objectif réaliste</li>
                <li>Partagez votre projet sur les réseaux</li>
              </ul>
            </div>

            <div className="sidebar-summary">
              <h3>Résumé</h3>
              <div className="summary-item">
                <span>Catégorie</span>
                <strong>{categories.find(c => c.id === form.category)?.name}</strong>
              </div>
              <div className="summary-item">
                <span>Objectif</span>
                <strong>{form.targetAmount ? `${parseInt(form.targetAmount).toLocaleString('fr-FR')} €` : '-'}</strong>
              </div>
              <div className="summary-item">
                <span>Durée</span>
                <strong>{form.daysLeft} jours</strong>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={submitting}>
              {submitting ? (
                <><span className="spinner-sm"></span> Création en cours...</>
              ) : (
                <><i className="fas fa-rocket"></i> Créer le projet</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
