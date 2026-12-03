import { ESRB } from '../utils/esrb.js'
import { esUrlWeb } from '../utils/esUrlWeb.js'

const ANIO_MINIMO = 1950
const ANIO_MAXIMO = new Date().getFullYear() + 5
const CAMPOS_ORDEN = ['titulo', 'anioSalida', 'puntuacion', 'createdAt']

const esTexto = (valor, maximo) => typeof valor === 'string' && valor.trim().length <= maximo
const esAnio = (valor) => Number.isInteger(valor) && valor >= ANIO_MINIMO && valor <= ANIO_MAXIMO
const esPuntuacion = (valor) => Number.isFinite(valor) && valor >= 0 && valor <= 10

export function validarJuego(req, res, next) {
  const {
    titulo,
    genero,
    plataforma,
    desarrollador = '',
    anioSalida = null,
    puntuacion = null,
    imagen = '',
    descripcion = '',
    multiplayer = false,
    servidoresActivos = false,
    esrb = null,
  } = req.body ?? {}
  const errors = {}

  if (!esTexto(titulo, 100) || titulo.trim().length < 2) {
    errors.titulo = 'El título es obligatorio (entre 2 y 100 caracteres)'
  }
  if (!esTexto(genero, 50) || !genero.trim()) {
    errors.genero = 'El género es obligatorio'
  }
  if (!esTexto(plataforma, 50) || !plataforma.trim()) {
    errors.plataforma = 'La plataforma es obligatoria'
  }
  if (!esTexto(desarrollador, 100)) {
    errors.desarrollador = 'El desarrollador admite hasta 100 caracteres'
  }
  if (anioSalida !== null && !esAnio(anioSalida)) {
    errors.anioSalida = `El año debe ser un número entre ${ANIO_MINIMO} y ${ANIO_MAXIMO}`
  }
  if (puntuacion !== null && !esPuntuacion(puntuacion)) {
    errors.puntuacion = 'La puntuación debe ser un número entre 0 y 10'
  }
  if (typeof imagen !== 'string' || (imagen !== '' && !esUrlWeb(imagen))) {
    errors.imagen = 'La imagen debe ser una dirección http o https'
  }
  if (!esTexto(descripcion, 2000)) {
    errors.descripcion = 'La descripción admite hasta 2000 caracteres'
  }
  if (typeof multiplayer !== 'boolean') {
    errors.multiplayer = 'Debe ser verdadero o falso'
  }
  if (typeof servidoresActivos !== 'boolean') {
    errors.servidoresActivos = 'Debe ser verdadero o falso'
  }
  if (esrb !== null && !ESRB.includes(esrb)) {
    errors.esrb = `La clasificación debe ser null o una de: ${ESRB.join(', ')}`
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Datos inválidos', errors })
  }

  req.body = {
    titulo,
    genero,
    plataforma,
    desarrollador,
    anioSalida,
    puntuacion,
    imagen,
    descripcion,
    multiplayer,
    servidoresActivos,
    esrb,
  }
  next()
}

function aLista(valor) {
  return [valor]
    .flat()
    .join(',')
    .split(',')
    .map((texto) => texto.trim())
    .filter(Boolean)
}

export function validarFiltros(req, res, next) {
  const { q, genero, plataforma, desarrollador, anioMin, anioMax, puntuacionMin, multiplayer } = req.query
  const { sort = 'titulo', order = 'asc' } = req.query
  const filtros = { sort, order }
  const errors = {}

  if (q !== undefined) {
    if (!esTexto(q, 100)) errors.q = 'La búsqueda debe ser un texto de hasta 100 caracteres'
    else if (q.trim()) filtros.q = q.trim()
  }

  if (desarrollador !== undefined) {
    if (!esTexto(desarrollador, 100)) errors.desarrollador = 'El desarrollador admite hasta 100 caracteres'
    else if (desarrollador.trim()) filtros.desarrollador = desarrollador.trim()
  }

  if (genero !== undefined) filtros.generos = aLista(genero)
  if (plataforma !== undefined) filtros.plataformas = aLista(plataforma)

  for (const [nombre, valor, esValido] of [
    ['anioMin', anioMin, esAnio],
    ['anioMax', anioMax, esAnio],
    ['puntuacionMin', puntuacionMin, esPuntuacion],
  ]) {
    if (valor === undefined || valor === '') continue
    if (!esValido(Number(valor))) errors[nombre] = 'Número fuera de rango'
    else filtros[nombre] = Number(valor)
  }

  if (multiplayer !== undefined && multiplayer !== '') {
    if (!['true', 'false'].includes(multiplayer)) errors.multiplayer = 'Debe ser true o false'
    else filtros.multiplayer = multiplayer === 'true'
  }

  if (!CAMPOS_ORDEN.includes(sort)) errors.sort = `Ordena por: ${CAMPOS_ORDEN.join(', ')}`
  if (!['asc', 'desc'].includes(order)) errors.order = 'El orden debe ser asc o desc'

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Filtros inválidos', errors })
  }

  req.filtros = filtros
  next()
}
