import express from 'express'
import { checkId, createPost, updatePost, deletePost, getPosts, getPostById } from '../controllers/post.js'
import { requireAdmin, requireAuth } from '../utils/authMiddleware.js'

const router = express.Router()
router.use(requireAuth)
router.param('id', checkId)

router.get('/', getPosts)
router.get('/:id', getPostById)
router.post('/', requireAdmin, createPost)
router.put('/edit/:id', requireAdmin, updatePost)
router.delete('/:id', requireAdmin, deletePost)

export default router
