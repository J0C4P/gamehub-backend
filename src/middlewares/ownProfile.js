import mongoose from 'mongoose'
import Profile from '../models/Profile.js'
import { httpError } from '../utils/httpError.js'

// Comprueba que :profileId exista y sea del usuario. Va siempre después de auth
export async function ownProfile(req, res, next) {
  const { profileId } = req.params

  if (!mongoose.isObjectIdOrHexString(profileId)) {
    throw httpError(400, 'Id de perfil inválido')
  }

  const profile = await Profile.findById(profileId)
  if (!profile) {
    throw httpError(404, 'Perfil no encontrado')
  }

  // Ni siquiera un admin accede a perfiles ajenos
  if (!profile.user.equals(req.user.id)) {
    throw httpError(403, 'Ese perfil no te pertenece')
  }

  req.profile = profile
  next()
}
