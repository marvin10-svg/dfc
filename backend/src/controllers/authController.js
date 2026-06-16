import bcrypt from 'bcryptjs'
import pool from '../config/db.js'
import { generateToken } from '../middleware/auth.js'

export async function register(req, res) {
  try {
    const { name, email, password, type } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Tous les champs sont requis' })
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Le mot de passe doit contenir au moins 6 caractères' })
    }

    const userType = type && ['creator', 'investor', 'donor'].includes(type) ? type : 'investor'

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email])
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Cet email est déjà utilisé' })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, type) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, userType]
    )

    const token = generateToken(result.insertId)

    res.status(201).json({
      success: true,
      message: 'Compte créé avec succès',
      token,
      user: { id: result.insertId, name, email, type: userType }
    })
  } catch (err) {
    console.error('Register error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email et mot de passe requis' })
    }

    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email])
    if (users.length === 0) {
      return res.status(401).json({ success: false, message: 'Email ou mot de passe incorrect' })
    }

    const user = users[0]
    const validPassword = await bcrypt.compare(password, user.password)
    if (!validPassword) {
      return res.status(401).json({ success: false, message: 'Email ou mot de passe incorrect' })
    }

    const token = generateToken(user.id)

    res.json({
      success: true,
      message: 'Connexion réussie',
      token,
      user: { id: user.id, name: user.name, email: user.email, type: user.type }
    })
  } catch (err) {
    console.error('Login error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}

export async function getMe(req, res) {
  try {
    const [users] = await pool.query(
      'SELECT id, name, email, type, created_at FROM users WHERE id = ?',
      [req.userId]
    )

    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' })
    }

    res.json({ success: true, user: users[0] })
  } catch (err) {
    console.error('Get me error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}

export async function getDashboard(req, res) {
  try {
    const [projects] = await pool.query(
      'SELECT COUNT(*) as count FROM projects WHERE creator_id = ?',
      [req.userId]
    )
    const [donations] = await pool.query(
      'SELECT COUNT(*) as count, COALESCE(SUM(amount), 0) as total FROM donations WHERE user_id = ?',
      [req.userId]
    )
    const [investments] = await pool.query(
      'SELECT COUNT(*) as count, COALESCE(SUM(amount), 0) as total FROM investments WHERE user_id = ?',
      [req.userId]
    )

    res.json({
      success: true,
      stats: {
        projects: projects[0].count,
        donations: donations[0].count,
        donationsTotal: donations[0].total,
        investments: investments[0].count,
        investmentsTotal: investments[0].total
      }
    })
  } catch (err) {
    console.error('Dashboard error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}
