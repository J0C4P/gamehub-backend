import { Router } from 'express'
import { listar, crear, obtener, actualizar, eliminar } from '../controllers/profileController.js'
import { listarParaPerfil, obtenerParaPerfil } from '../controllers/gameController.js'
import { auth } from '../middlewares/auth.js'
import { loadGame } from '../middlewares/loadGame.js'
import { ownProfile } from '../middlewares/ownProfile.js'
import { validarFiltros } from '../validators/gameValidator.js'
import { validarPerfil } from '../validators/profileValidator.js'

const router = Router()

// Todas las rutas de perfiles exigen sesión
router.use(auth)

router.get('/', listar)
router.post('/', validarPerfil, crear)
router.get('/:profileId', ownProfile, obtener)
router.put('/:profileId', ownProfile, validarPerfil, actualizar)
router.delete('/:profileId', ownProfile, eliminar)

router.get('/:profileId/games', ownProfile, validarFiltros, listarParaPerfil)
router.get('/:profileId/games/:gameId', ownProfile, loadGame, obtenerParaPerfil)

export default router
