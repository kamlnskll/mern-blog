import express from 'express'
import { rateLimit } from 'express-rate-limit'
import { loginUser, registerUser } from '../controllers/user.js'

export default function userRoutes({ authLimit }) {
  const router = express.Router()
  router.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: authLimit, standardHeaders: 'draft-8', legacyHeaders: false }))
  router.post('/register', registerUser)
  router.post('/login', loginUser)
  return router
}
