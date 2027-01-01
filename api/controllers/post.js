import mongoose from 'mongoose'
import Post from '../models/Posts.js'
import { httpError } from '../utils/httpError.js'

// Only these fields can be written by a request.
const FIELDS = ['img', 'title', 'shortDesc', 'body']
const pick = (source = {}) =>
  Object.fromEntries(
    FIELDS.filter((f) => source[f] !== undefined).map((f) => {
      if (typeof source[f] !== 'string') throw httpError(400, `${f} must be text`)
      return [f, source[f]]
    })
  )

const found = (post) => {
  if (!post) throw httpError(404, 'Post not found')
  return post
}

export const checkId = (req, res, next, id) =>
  mongoose.isValidObjectId(id) ? next() : next(httpError(404, 'Post not found'))

export const createPost = async (req, res) => res.status(201).json(await Post.create(pick(req.body)))

export const updatePost = async (req, res) => {
  const updated = await Post.findByIdAndUpdate(
    req.params.id,
    { $set: pick(req.body) },
    { returnDocument: 'after', runValidators: true }
  )
  res.json(found(updated))
}

export const deletePost = async (req, res) => {
  found(await Post.findByIdAndDelete(req.params.id))
  res.json('Post Deleted')
}

export const getPosts = async (req, res) => res.json(await Post.find())

export const getPostById = async (req, res) => res.json(found(await Post.findById(req.params.id)))
