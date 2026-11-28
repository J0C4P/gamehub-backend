import { ESRB } from './esrb.js'
import { esUrlWeb } from './esUrlWeb.js'

const GENEROS_POR_PRIORIDAD = [
  ['RPG', ['role-playing-games-rpg']],
  ['Deportes', ['sports', 'racing']],
  ['Estrategia', ['strategy']],
  ['Simulación', ['simulation']],
  ['Aventura', ['adventure']],
  ['Acción', ['action', 'shooter', 'platformer', 'fighting', 'arcade']],
]

const PLATAFORMAS_POR_PRIORIDAD = [
  ['PC', ['pc', 'macos', 'linux']],
  ['PlayStation', ['playstation5', 'playstation4', 'playstation3', 'playstation2', 'playstation1', 'ps-vita', 'psp']],
  ['Xbox', ['xbox-series-x', 'xbox-one', 'xbox360', 'xbox-old']],
  ['Switch', ['nintendo-switch', 'nintendo-switch-2']],
  ['Móvil', ['ios', 'android']],
]

const ETIQUETAS_TERROR = ['horror', 'survival-horror']
const ETIQUETAS_MULTIJUGADOR = [
  'multiplayer',
  'online-co-op',
  'online-pvp',
  'local-multiplayer',
  'massively-multiplayer',
]

const buscarCoincidencia = (tabla, slugs) =>
  tabla.find(([, posibles]) => posibles.some((slug) => slugs.includes(slug)))?.[0]

export function mapearJuego(datos) {
  const generos = datos.genres?.map(({ slug }) => slug) ?? []
  const plataformas = datos.platforms?.map(({ platform }) => platform.slug) ?? []
  const etiquetas = datos.tags?.map(({ slug }) => slug) ?? []
  const esTerror = ETIQUETAS_TERROR.some((slug) => etiquetas.includes(slug))
  const anio = Number(datos.released?.slice(0, 4))
  const esrb = datos.esrb_rating?.slug

  return {
    externalId: datos.id,
    titulo: datos.name.trim().slice(0, 100),
    genero: esTerror ? 'Terror' : (buscarCoincidencia(GENEROS_POR_PRIORIDAD, generos) ?? 'Otro'),
    plataforma: buscarCoincidencia(PLATAFORMAS_POR_PRIORIDAD, plataformas) ?? 'Otra',
    desarrollador: (datos.developers?.[0]?.name ?? '').slice(0, 100),
    anioSalida: anio >= 1950 ? anio : null,
    puntuacion: datos.rating > 0 ? Math.round(datos.rating * 20) / 10 : null,
    imagen: esUrlWeb(datos.background_image ?? '') ? datos.background_image : '',
    descripcion: (datos.description_raw ?? '').trim().slice(0, 2000),
    multiplayer: [...etiquetas, ...generos].some((slug) => ETIQUETAS_MULTIJUGADOR.includes(slug)),
    servidoresActivos: false,
    esrb: ESRB.includes(esrb) ? esrb : null,
  }
}
