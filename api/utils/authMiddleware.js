import jwt from 'jsonwebtoken'
import Users from '../models/Users.js'
import { readSecret } from '../config.js'

export const generateAccessToken = (id) =>
  jwt.sign({}, readSecret('JWT_SECRET'), { subject: String(id), algorithm: 'HS256', expiresIn: '15m' })

export const requireAuth = async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ')
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ error: 'Auth token required' })

  let payload
  try {
    payload = jwt.verify(token, readSecret('JWT_SECRET'), { algorithms: ['HS256'] })
  } catch {
    return res.status(401).json({ error: 'Request not authorized' })
  }

  // The role is read from the database, so removing admin rights takes effect at once.
  req.user = await Users.findById(payload.sub).select('isAdmin')
  if (!req.user) return res.status(401).json({ error: 'Request not authorized' })
  next()
}

// Must run after requireAuth.
export const requireAdmin = (req, res, next) =>
  req.user.isAdmin ? next() : res.status(403).json({ error: 'Administrator access required' })
