import Library from '../models/Library.js'
import Profile from '../models/Profile.js'
import Review from '../models/Review.js'
import { httpError } from '../utils/httpError.js'

export const MAX_PERFILES = 5

export function listar(userId) {
  return Profile.find({ user: userId }).sort('createdAt')
}

export async function crear(userId, datos) {
  const cantidad = await Profile.countDocuments({ user: userId })
  if (cantidad >= MAX_PERFILES) {
    throw httpError(409, `Llegaste al máximo de ${MAX_PERFILES} perfiles`)
  }

  return Profile.create({ ...datos, user: userId })
}

export function actualizar(profile, datos) {
  profile.set(datos)
  return profile.save()
}

export async function eliminar(profile) {
  await Library.deleteMany({ profile: profile._id })
  await Review.deleteMany({ profile: profile._id })
  return profile.deleteOne()
}
