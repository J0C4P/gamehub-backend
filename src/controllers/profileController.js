import * as profileService from '../services/profileService.js'

export async function listar(req, res) {
  res.json(await profileService.listar(req.user.id))
}

export async function crear(req, res) {
  res.status(201).json(await profileService.crear(req.user.id, req.body))
}

// En las rutas con :profileId, ownProfile ya dejó el perfil en req.profile
export function obtener(req, res) {
  res.json(req.profile)
}

export async function actualizar(req, res) {
  res.json(await profileService.actualizar(req.profile, req.body))
}

export async function eliminar(req, res) {
  await profileService.eliminar(req.profile)
  res.status(204).end()
}
