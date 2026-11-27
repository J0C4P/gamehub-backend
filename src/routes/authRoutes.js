import { Router } from 'express'
import { register, login, me } from '../controllers/authController.js'
import { auth } from '../middlewares/auth.js'
import { validarCredenciales } from '../validators/authValidator.js'

const router = Router()

router.post('/register', validarCredenciales, register)
router.post('/login', validarCredenciales, login)
router.get('/me', auth, me)

export default router
