import { Router } from 'express'
import authRoutes from './authRoutes.js'
import profileRoutes from './profileRoutes.js'

// Reúne las rutas de cada recurso; app.js las monta bajo /api
const router = Router()

router.use('/auth', authRoutes)
router.use('/profiles', profileRoutes)

export default router
