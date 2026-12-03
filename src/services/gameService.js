import Game from '../models/Game.js'
import Library from '../models/Library.js'
import Review from '../models/Review.js'
import { clasificacionesPermitidas } from '../utils/esrb.js'
import { httpError } from '../utils/httpError.js'

const escaparRegex = (texto) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function construirConsulta({ q, generos, plataformas, desarrollador, anioMin, anioMax, puntuacionMin, multiplayer }) {
  const consulta = {}

  if (q) consulta.titulo = { $regex: escaparRegex(q), $options: 'i' }
  if (generos?.length) consulta.genero = { $in: generos }
  if (plataformas?.length) consulta.plataforma = { $in: plataformas }
  if (desarrollador) consulta.desarrollador = desarrollador
  if (anioMin !== undefined || anioMax !== undefined) {
    consulta.anioSalida = {}
    if (anioMin !== undefined) consulta.anioSalida.$gte = anioMin
    if (anioMax !== undefined) consulta.anioSalida.$lte = anioMax
  }
  if (puntuacionMin !== undefined) consulta.puntuacion = { $gte: puntuacionMin }
  if (multiplayer !== undefined) consulta.multiplayer = multiplayer

  return consulta
}

function buscar(consulta, { sort, order }) {
  return Game.find(consulta)
    .collation({ locale: 'es' })
    .sort({ [sort]: order, _id: 1 })
}

export function listarTodos(filtros) {
  return buscar(construirConsulta(filtros), filtros)
}

export function listarParaPerfil(profile, filtros) {
  const consulta = construirConsulta(filtros)
  consulta.esrb = { $in: clasificacionesPermitidas(profile.tipo) }
  return buscar(consulta, filtros)
}

export async function listarDesarrolladores(profile) {
  const nombres = await Game.distinct('desarrollador', {
    esrb: { $in: clasificacionesPermitidas(profile.tipo) },
    desarrollador: { $nin: ['', null] },
  })
  return nombres.sort((a, b) => a.localeCompare(b, 'es'))
}

export function comprobarEdad(profile, game) {
  if (!clasificacionesPermitidas(profile.tipo).includes(game.esrb)) {
    throw httpError(403, 'Este juego no está disponible para este perfil')
  }
}

export function crear(datos) {
  return Game.create(datos)
}

export function actualizar(game, datos) {
  game.set(datos)
  return game.save()
}

export async function eliminar(game) {
  await Library.deleteMany({ game: game._id })
  await Review.deleteMany({ game: game._id })
  return game.deleteOne()
}
