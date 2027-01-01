import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import request from 'supertest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { createApp } from '../app.js'
import Users from '../models/Users.js'

process.env.JWT_SECRET = 'test-only-secret'
const app = createApp({ authLimit: 1000 })
const bearer = (t) => ({ Authorization: `Bearer ${t}` })
const account = (email, extra = {}) => ({ firstName: 'A', lastName: 'B', email, password: 'correct-horse', ...extra })
let db, userToken, adminToken, postId

before(async () => {
  db = await MongoMemoryServer.create()
  await mongoose.connect(db.getUri())
})
after(async () => {
  await mongoose.disconnect()
  await db?.stop()
})

test('health and readiness respond', async () => {
  await request(app).get('/healthz').expect(200)
  await request(app).get('/readyz').expect(200)
})

test('registration cannot create an administrator', async () => {
  const res = await request(app).post('/api/users/register').send(account('user@example.com', { isAdmin: true })).expect(201)
  assert.equal(res.body.isAdmin, false)
  assert.equal(res.body.password, undefined)
  userToken = res.body.token
})

test('login rejects query operators and wrong passwords', async () => {
  await request(app).post('/api/users/login').send({ email: { $ne: null }, password: 'correct-horse' }).expect(400)
  await request(app).post('/api/users/login').send({ email: 'user@example.com', password: 'wrong-password' }).expect(400)
})

test('posts need a valid token', async () => {
  await request(app).get('/api/posts').expect(401)
  await request(app).get('/api/posts').set(bearer('not-a-token')).expect(401)
})

test('a normal user is refused, not left hanging', async () => {
  await request(app).post('/api/posts').set(bearer(userToken)).send({ title: 't', body: 'b' }).expect(403)
})

test('an administrator can create, read, update and delete', async () => {
  await request(app).post('/api/users/register').send(account('admin@example.com')).expect(201)
  await Users.updateOne({ email: 'admin@example.com' }, { isAdmin: true })
  adminToken = (await request(app).post('/api/users/login').send(account('admin@example.com')).expect(200)).body.token

  const created = await request(app).post('/api/posts').set(bearer(adminToken))
    .send({ title: 'Hello', shortDesc: 'Short', body: 'Body', unexpected: 'x' }).expect(201)
  postId = created.body._id
  assert.equal(created.body.shortDesc, 'Short')
  assert.equal(created.body.unexpected, undefined)

  await request(app).get(`/api/posts/${postId}`).set(bearer(userToken)).expect(200)
  const updated = await request(app).put(`/api/posts/edit/${postId}`).set(bearer(adminToken)).send({ title: 'New' }).expect(200)
  assert.equal(updated.body.title, 'New')
  await request(app).delete(`/api/posts/${postId}`).set(bearer(adminToken)).expect(200)
  await request(app).get(`/api/posts/${postId}`).set(bearer(adminToken)).expect(404)
})

test('invalid input is rejected', async () => {
  await request(app).post('/api/posts').set(bearer(adminToken)).send({ title: { $gt: '' }, body: 'b' }).expect(400)
  await request(app).post('/api/posts').set(bearer(adminToken)).send({ title: 't', body: 'b', img: 'javascript:alert(1)' }).expect(400)
  await request(app).get('/api/posts/not-an-id').set(bearer(adminToken)).expect(404)
})

test('authentication is rate limited', async () => {
  const limited = createApp({ authLimit: 2 })
  const attempt = () => request(limited).post('/api/users/login').send({ email: 'x@example.com', password: 'nope' })
  await attempt().expect(400)
  await attempt().expect(400)
  await attempt().expect(429)
})
