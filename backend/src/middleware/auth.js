import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET || 'bantou_default_secret'

export function generateToken(userId) {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: '24h' })
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET)
}

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Token manquant' })
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = verifyToken(token)
    req.userId = decoded.id
    next()
  } catch {
    return res.status(401).json({ success: false, message: 'Token invalide ou expiré' })
  }
}

export function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    req.userId = null
    return next()
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = verifyToken(token)
    req.userId = decoded.id
  } catch {
    req.userId = null
  }
  next()
}
