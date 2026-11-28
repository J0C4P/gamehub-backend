import mongoose from 'mongoose'
import { ESTADOS } from '../utils/estados.js'

const mensajeEstado = `El estado debe ser: ${ESTADOS.join(', ')}`

export function validarAlta(req, res, next) {
  const { gameId, estado = 'quiero' } = req.body ?? {}
  const errors = {}

  if (typeof gameId !== 'string' || !mongoose.isObjectIdOrHexString(gameId)) {
    errors.gameId = 'Id de juego inválido'
  }
  if (!ESTADOS.includes(estado)) {
    errors.estado = mensajeEstado
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Datos inválidos', errors })
  }

  req.body = { gameId, estado }
  next()
}

export function validarEstado(req, res, next) {
  const { estado } = req.body ?? {}

  if (!ESTADOS.includes(estado)) {
    return res.status(400).json({ message: 'Datos inválidos', errors: { estado: mensajeEstado } })
  }

  req.body = { estado }
  next()
}
