import { env } from '../config/env.js'
import { httpError } from '../utils/httpError.js'

const URL_BASE = 'https://api.rawg.io/api'
const ESPERA_MAXIMA = 10000

async function pedir(ruta, parametros = {}) {
  if (!env.rawgApiKey) {
    throw httpError(503, 'La importación desde RAWG no está configurada')
  }

  const url = new URL(URL_BASE + ruta)
  url.search = new URLSearchParams({ ...parametros, key: env.rawgApiKey })

  let respuesta
  let datos
  try {
    respuesta = await fetch(url, { signal: AbortSignal.timeout(ESPERA_MAXIMA) })
    if (respuesta.ok) datos = await respuesta.json()
  } catch {
    throw httpError(502, 'No se pudo obtener la respuesta de RAWG. Intenta de nuevo')
  }

  if (respuesta.status === 404) {
    throw httpError(404, 'Ese juego no existe en RAWG')
  }
  if (!respuesta.ok) {
    throw httpError(502, 'RAWG rechazó la petición. Intenta más tarde')
  }

  return datos
}

export async function buscarJuegos(q) {
  const { results } = await pedir('/games', { search: q, page_size: 10 })
  return results
}

export function obtenerJuego(id) {
  return pedir(`/games/${id}`)
}
