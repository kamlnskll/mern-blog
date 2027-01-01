// Creates the administrator, or promotes an existing account and resets its password.
import bcrypt from 'bcrypt'
import mongoose from 'mongoose'
import Users from '../models/Users.js'
import { readSecret } from '../config.js'

const email = readSecret('ADMIN_EMAIL').toLowerCase()
const password = readSecret('ADMIN_PASSWORD')
if (password.length < 12 || Buffer.byteLength(password) > 72) throw new Error('ADMIN_PASSWORD must be 12 to 72 characters')

await mongoose.connect(readSecret('MONGO'))
await Users.updateOne(
  { email },
  {
    $set: { password: await bcrypt.hash(password, 12), isAdmin: true },
    $setOnInsert: { firstName: 'Site', lastName: 'Admin' },
  },
  { upsert: true }
)
console.log('Administrator ready')
await mongoose.disconnect()
