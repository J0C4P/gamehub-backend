import { Router } from 'express'
import { listar, obtener, crear, actualizar, eliminar } from '../controllers/gameController.js'
import { auth } from '../middlewares/auth.js'
import { loadGame } from '../middlewares/loadGame.js'
import { requireRole } from '../middlewares/requireRole.js'
import { validarFiltros, validarJuego } from '../validators/gameValidator.js'

const router = Router()

router.use(auth, requireRole('admin'))

router.get('/', validarFiltros, listar)
router.post('/', validarJuego, crear)
router.get('/:gameId', loadGame, obtener)
router.put('/:gameId', loadGame, validarJuego, actualizar)
router.delete('/:gameId', loadGame, eliminar)

export default router
