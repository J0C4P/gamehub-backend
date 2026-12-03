import { Router } from 'express'
import authRoutes from './authRoutes.js'
import externalRoutes from './externalRoutes.js'
import gameRoutes from './gameRoutes.js'
import profileRoutes from './profileRoutes.js'
import reviewRoutes from './reviewRoutes.js'

// Reúne las rutas de cada recurso; app.js las monta bajo /api
const router = Router()

router.use('/auth', authRoutes)
router.use('/profiles', profileRoutes)
router.use('/games', gameRoutes)
router.use('/external', externalRoutes)
router.use('/reviews', reviewRoutes)

export default router
