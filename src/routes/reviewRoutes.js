import { Router } from 'express'
import { moderar } from '../controllers/reviewController.js'
import { auth } from '../middlewares/auth.js'
import { requireRole } from '../middlewares/requireRole.js'

const router = Router()

router.delete('/:reviewId', auth, requireRole('admin'), moderar)

export default router
