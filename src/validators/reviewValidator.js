import { HORAS_JUGADAS } from '../utils/horas.js'

export function validarResena(req, res, next) {
  const { puntuacion, comentario = '', horasJugadas = null } = req.body ?? {}
  const errors = {}

  if (!Number.isInteger(puntuacion) || puntuacion < 1 || puntuacion > 5) {
    errors.puntuacion = 'La puntuación debe ser un número entero entre 1 y 5'
  }
  if (typeof comentario !== 'string' || comentario.trim().length > 500) {
    errors.comentario = 'El comentario admite hasta 500 caracteres'
  }
  if (horasJugadas !== null && !HORAS_JUGADAS.includes(horasJugadas)) {
    errors.horasJugadas = `Las horas deben ser null o una de: ${HORAS_JUGADAS.join(', ')}`
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Datos inválidos', errors })
  }

  req.body = { puntuacion, comentario: comentario.trim(), horasJugadas }
  next()
}
