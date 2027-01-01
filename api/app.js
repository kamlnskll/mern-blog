import express from 'express'
import helmet from 'helmet'
import mongoose from 'mongoose'
import postRoutes from './routes/Post.js'
import userRoutes from './routes/User.js'

// No CORS headers: the client reaches the API on its own origin through a proxy.
export function createApp({ authLimit = 20 } = {}) {
  const app = express()
  app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 0))
  app.use(helmet())
  app.use(express.json({ limit: '100kb' }))

  app.get('/healthz', (req, res) => res.json({ status: 'ok' }))
  app.get('/readyz', (req, res) => {
    const ready = mongoose.connection.readyState === 1
    res.status(ready ? 200 : 503).json({ status: ready ? 'ready' : 'database unavailable' })
  })

  app.use('/api/posts', postRoutes)
  app.use('/api/users', userRoutes({ authLimit }))

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    if (err.name === 'ValidationError') return res.status(400).json({ error: err.message })
    const status = err.status ?? 500
    if (status >= 500) console.error(err)
    res.status(status).json({ error: err.expose ? err.message : 'Internal server error' })
  })
  return app
}
