import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { initDatabase } from './config/db.js'
import authRoutes from './routes/auth.js'
import projectRoutes from './routes/projects.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API BANTOU opérationnelle' })
})

// Start server
async function start() {
  try {
    await initDatabase()
    app.listen(PORT, () => {
      console.log(`Serveur BANTOU démarré sur http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error('Erreur de démarrage:', err)
    process.exit(1)
  }
}

start()
