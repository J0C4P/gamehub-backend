import mongoose from 'mongoose'
import Game from '../models/Game.js'
import { httpError } from '../utils/httpError.js'

export async function loadGame(req, res, next) {
  const { gameId } = req.params

  if (!mongoose.isObjectIdOrHexString(gameId)) {
    throw httpError(400, 'Id de juego inválido')
  }

  const game = await Game.findById(gameId)
  if (!game) {
    throw httpError(404, 'Juego no encontrado')
  }

  req.game = game
  next()
}
