import bcrypt from 'bcrypt'
import Users from '../models/Users.js'
import { generateAccessToken } from '../utils/authMiddleware.js'
import { httpError } from '../utils/httpError.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Only strings are accepted, which blocks query operators such as {"$ne": null}.
const isText = (v) => typeof v === 'string' && v.trim().length > 0

const session = (user) => ({
  _id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  isAdmin: user.isAdmin,
  token: generateAccessToken(user._id),
})

export const registerUser = async (req, res) => {
  // isAdmin is deliberately not read from the request.
  const { firstName, lastName, email, password } = req.body ?? {}
  if (![firstName, lastName, email, password].every(isText)) throw httpError(400, 'Please fill out all fields')
  if (!EMAIL.test(email)) throw httpError(400, 'Invalid email address')
  // bcrypt ignores everything after 72 bytes.
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    throw httpError(400, 'Password must be 8 to 72 characters')
  }
  if (await Users.exists({ email: email.toLowerCase() })) throw httpError(400, 'User already exists')

  const user = await Users.create({ firstName, lastName, email, password: await bcrypt.hash(password, 12) })
  res.status(201).json(session(user))
}

export const loginUser = async (req, res) => {
  const { email, password } = req.body ?? {}
  if (!isText(email) || !isText(password)) throw httpError(400, 'Invalid credentials')
  const user = await Users.findOne({ email: email.toLowerCase() })
  if (!user || !(await bcrypt.compare(password, user.password))) throw httpError(400, 'Invalid credentials')
  res.json(session(user))
}
