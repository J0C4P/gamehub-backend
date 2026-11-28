import { Router } from 'express'
import { buscar, importar } from '../controllers/externalController.js'
import { auth } from '../middlewares/auth.js'
import { requireRole } from '../middlewares/requireRole.js'
import { validarBusqueda, validarImportacion } from '../validators/externalValidator.js'

const router = Router()

router.use(auth, requireRole('admin'))

router.get('/games', validarBusqueda, buscar)
router.post('/games/import', validarImportacion, importar)

export default router
