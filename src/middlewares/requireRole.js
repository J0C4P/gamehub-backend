import { httpError } from '../utils/httpError.js'

// Autorización: ¿puede hacerlo? Va siempre después de auth, que crea req.user
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw httpError(403, 'No tienes permiso para esta acción')
    }
    next()
  }
}
