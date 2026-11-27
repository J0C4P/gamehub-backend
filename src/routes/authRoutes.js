import { Router } from 'express'
import { register, login } from '../controllers/authController.js'
import { validarCredenciales } from '../validators/authValidator.js'

const router = Router()

router.post('/register', validarCredenciales, register)
router.post('/login', validarCredenciales, login)

export default router
