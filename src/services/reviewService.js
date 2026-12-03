import mongoose from 'mongoose'
import Review from '../models/Review.js'
import { httpError } from '../utils/httpError.js'
import { comprobarEdad } from './gameService.js'

const puedeComentar = (profile) => profile.tipo !== 'infantil'

function presentar(review, lector) {
  return {
    id: review.id,
    puntuacion: review.puntuacion,
    comentario: puedeComentar(lector) ? review.comentario : '',
    horasJugadas: review.horasJugadas,
    fecha: review.updatedAt,
    autor: { nombre: review.profile.nombre, avatar: review.profile.avatar },
  }
}

const datosPermitidos = (profile, datos) =>
  puedeComentar(profile) ? datos : { ...datos, comentario: '' }

async function buscarPropia(profile, game) {
  const review = await Review.findOne({ profile: profile._id, game: game._id })
  if (!review) {
    throw httpError(404, 'Todavía no reseñaste este juego')
  }
  return review
}

async function completar(review, profile) {
  await review.populate('profile', 'nombre avatar')
  return presentar(review, profile)
}

export async function listar(profile, game) {
  comprobarEdad(profile, game)

  const reviews = (
    await Review.find({ game: game._id })
      .sort({ updatedAt: -1, _id: -1 })
      .populate('profile', 'nombre avatar')
  ).filter((review) => review.profile)

  const esPropia = (review) => review.profile._id.equals(profile._id)
  const propia = reviews.find(esPropia)
  const suma = reviews.reduce((total, { puntuacion }) => total + puntuacion, 0)

  return {
    cantidad: reviews.length,
    promedio: reviews.length ? Math.round((suma / reviews.length) * 10) / 10 : null,
    propia: propia ? presentar(propia, profile) : null,
    otras: reviews.filter((review) => !esPropia(review)).map((review) => presentar(review, profile)),
  }
}

export async function crear(profile, game, datos) {
  comprobarEdad(profile, game)

  try {
    const review = await Review.create({
      ...datosPermitidos(profile, datos),
      profile: profile._id,
      game: game._id,
    })
    return await completar(review, profile)
  } catch (error) {
    if (error.code === 11000) {
      throw httpError(409, 'Ya reseñaste este juego')
    }
    throw error
  }
}

export async function actualizar(profile, game, datos) {
  comprobarEdad(profile, game)
  const review = await buscarPropia(profile, game)
  review.set(datosPermitidos(profile, datos))
  await review.save()
  return completar(review, profile)
}

export async function quitar(profile, game) {
  const review = await buscarPropia(profile, game)
  await review.deleteOne()
}

export async function moderar(reviewId) {
  if (!mongoose.isObjectIdOrHexString(reviewId)) {
    throw httpError(400, 'Id de reseña inválido')
  }
  if (!(await Review.findByIdAndDelete(reviewId))) {
    throw httpError(404, 'Reseña no encontrada')
  }
}
