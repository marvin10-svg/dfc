import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.js'
import { register, login, getMe, getDashboard } from '../controllers/authController.js'

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.get('/me', authMiddleware, getMe)
router.get('/dashboard', authMiddleware, getDashboard)

export default router
