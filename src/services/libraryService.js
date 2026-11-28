import Game from '../models/Game.js'
import Library from '../models/Library.js'
import { clasificacionesPermitidas } from '../utils/esrb.js'
import { httpError } from '../utils/httpError.js'
import { comprobarEdad } from './gameService.js'

async function buscarEntrada(profile, game) {
  const entrada = await Library.findOne({ profile: profile._id, game: game._id })
  if (!entrada) {
    throw httpError(404, 'Ese juego no está en la biblioteca')
  }
  return entrada
}

export async function listar(profile) {
  const entradas = await Library.find({ profile: profile._id })
    .sort({ createdAt: -1, _id: -1 })
    .populate('game')

  const permitidas = clasificacionesPermitidas(profile.tipo)
  return entradas.filter(({ game }) => game && permitidas.includes(game.esrb))
}

export async function agregar(profile, { gameId, estado }) {
  const game = await Game.findById(gameId)
  if (!game) {
    throw httpError(404, 'Juego no encontrado')
  }
  comprobarEdad(profile, game)

  try {
    const entrada = await Library.create({ profile: profile._id, game: game._id, estado })
    return await entrada.populate('game')
  } catch (error) {
    if (error.code === 11000) {
      throw httpError(409, 'Ese juego ya está en la biblioteca')
    }
    throw error
  }
}

export async function cambiarEstado(profile, game, { estado }) {
  comprobarEdad(profile, game)
  const entrada = await buscarEntrada(profile, game)
  entrada.estado = estado
  await entrada.save()
  return entrada.populate('game')
}

export async function quitar(profile, game) {
  const entrada = await buscarEntrada(profile, game)
  await entrada.deleteOne()
}
