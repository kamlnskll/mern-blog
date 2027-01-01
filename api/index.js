import mongoose from 'mongoose'
import { createApp } from './app.js'
import { readSecret } from './config.js'

const port = Number(process.env.PORT ?? 8080)

readSecret('JWT_SECRET') // fail at startup, not on the first login
await mongoose.connect(readSecret('MONGO'))
const server = createApp().listen(port, () => console.log(`API listening on port ${port}`))

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.once(signal, () => server.close(() => mongoose.disconnect()))
}
