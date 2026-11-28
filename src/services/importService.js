import Game from '../models/Game.js'
import { httpError } from '../utils/httpError.js'
import { mapearJuego } from '../utils/mapearRawg.js'
import * as rawgService from './rawgService.js'

export async function buscar(q) {
  const juegos = (await rawgService.buscarJuegos(q)).map(mapearJuego)

  const importados = await Game.find(
    { externalId: { $in: juegos.map(({ externalId }) => externalId) } },
    'externalId',
  )
  const idPorExterno = new Map(importados.map((game) => [game.externalId, game.id]))

  return juegos.map(({ externalId, titulo, imagen, anioSalida, genero, plataforma, esrb }) => ({
    externalId,
    titulo,
    imagen,
    anioSalida,
    genero,
    plataforma,
    esrb,
    gameId: idPorExterno.get(externalId) ?? null,
  }))
}

export async function importar(externalId) {
  if (await Game.exists({ externalId })) {
    throw httpError(409, 'Ese juego ya está en el catálogo')
  }

  const datos = await rawgService.obtenerJuego(externalId)
  return Game.create(mapearJuego(datos))
}
