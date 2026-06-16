import pool from '../config/db.js'

export async function listProjects(req, res) {
  try {
    const { category, status, search, limit } = req.query
    let query = 'SELECT p.*, u.name as creator_name FROM projects p JOIN users u ON p.creator_id = u.id WHERE 1=1'
    const params = []

    if (category && category !== 'all') {
      query += ' AND p.category = ?'
      params.push(category)
    }
    if (status) {
      query += ' AND p.status = ?'
      params.push(status)
    }
    if (search) {
      query += ' AND (p.title LIKE ? OR p.description LIKE ?)'
      params.push('%' + search + '%', '%' + search + '%')
    }

    query += ' ORDER BY p.is_featured DESC, p.created_at DESC'

    if (limit) {
      query += ' LIMIT ?'
      params.push(parseInt(limit))
    }

    const [projects] = await pool.query(query, params)
    res.json({ success: true, data: projects, total: projects.length })
  } catch (err) {
    console.error('List projects error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}

export async function getProject(req, res) {
  try {
    const [projects] = await pool.query(
      'SELECT p.*, u.name as creator_name FROM projects p JOIN users u ON p.creator_id = u.id WHERE p.id = ?',
      [req.params.id]
    )

    if (projects.length === 0) {
      return res.status(404).json({ success: false, message: 'Projet non trouvé' })
    }

    const [donations] = await pool.query(
      'SELECT d.*, u.name as donor_name FROM donations d JOIN users u ON d.user_id = u.id WHERE d.project_id = ? ORDER BY d.created_at DESC LIMIT 10',
      [req.params.id]
    )

    res.json({ success: true, data: projects[0], donations })
  } catch (err) {
    console.error('Get project error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}

export async function createProject(req, res) {
  try {
    const { title, description, category, target_amount, days_left } = req.body

    if (!title || !description || !category || !target_amount) {
      return res.status(400).json({ success: false, message: 'Champs requis manquants' })
    }

    const endsAt = new Date()
    endsAt.setDate(endsAt.getDate() + (days_left || 30))

    const [result] = await pool.query(
      'INSERT INTO projects (title, description, category, creator_id, target_amount, days_left, ends_at, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, category, req.userId, target_amount, days_left || 30, endsAt, 'active']
    )

    res.status(201).json({ success: true, message: 'Projet créé', projectId: result.insertId })
  } catch (err) {
    console.error('Create project error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}

export async function getStats(req, res) {
  try {
    const [projects] = await pool.query('SELECT COUNT(*) as total, COALESCE(SUM(collected_amount), 0) as totalRaised FROM projects')
    const [users] = await pool.query('SELECT COUNT(*) as total FROM users')
    const [success] = await pool.query("SELECT COUNT(*) as count FROM projects WHERE collected_amount >= target_amount AND status = 'active'")

    const totalProjects = projects[0].total
    const successRate = totalProjects > 0 ? (success[0].count / totalProjects) * 100 : 0

    res.json({
      success: true,
      data: {
        totalRaised: projects[0].totalRaised,
        totalProjects,
        totalBackers: 543,
        successRate: Math.round(successRate),
        uniqueCountries: 54
      }
    })
  } catch (err) {
    console.error('Stats error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}

export async function makeDonation(req, res) {
  try {
    const { projectId, amount, message, donorName, donorEmail } = req.body

    if (!projectId || !amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Montant invalide' })
    }

    const userId = req.userId || null

    if (!userId && (!donorName || !donorEmail)) {
      return res.status(400).json({ success: false, message: 'Nom et email requis pour un don anonyme' })
    }

    const [result] = await pool.query(
      'INSERT INTO donations (user_id, project_id, amount, message, donor_name, donor_email) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, projectId, amount, message || null, donorName || null, donorEmail || null]
    )

    await pool.query(
      'UPDATE projects SET collected_amount = collected_amount + ?, backers_count = backers_count + 1 WHERE id = ?',
      [amount, projectId]
    )

    res.status(201).json({ success: true, message: 'Don effectué', donationId: result.insertId })
  } catch (err) {
    console.error('Donation error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}

export async function makeInvestment(req, res) {
  try {
    const { projectId, amount, type, duration } = req.body

    if (!projectId || !amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Montant invalide' })
    }

    const [result] = await pool.query(
      'INSERT INTO investments (user_id, project_id, amount, type, duration) VALUES (?, ?, ?, ?, ?)',
      [req.userId, projectId, amount, type || 'equity', duration || 12]
    )

    await pool.query(
      'UPDATE projects SET collected_amount = collected_amount + ? WHERE id = ?',
      [amount, projectId]
    )

    res.status(201).json({ success: true, message: 'Investissement effectué', investmentId: result.insertId })
  } catch (err) {
    console.error('Investment error:', err)
    res.status(500).json({ success: false, message: 'Erreur serveur' })
  }
}
