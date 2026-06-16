import { Router } from 'express'
import { authMiddleware, optionalAuth } from '../middleware/auth.js'
import { listProjects, getProject, createProject, getStats, makeDonation, makeInvestment } from '../controllers/projectController.js'

const router = Router()

router.get('/', listProjects)
router.get('/stats', getStats)
router.get('/:id', getProject)
router.post('/', authMiddleware, createProject)
router.post('/donate', optionalAuth, makeDonation)
router.post('/invest', authMiddleware, makeInvestment)

export default router
