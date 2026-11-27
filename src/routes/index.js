import { Router } from 'express'
import authRoutes from './authRoutes.js'

// Reúne las rutas de cada recurso; app.js las monta bajo /api
const router = Router()

router.use('/auth', authRoutes)

export default router
