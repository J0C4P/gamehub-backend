import * as libraryService from '../services/libraryService.js'

export async function listar(req, res) {
  res.json(await libraryService.listar(req.profile))
}

export async function agregar(req, res) {
  res.status(201).json(await libraryService.agregar(req.profile, req.body))
}

export async function cambiarEstado(req, res) {
  res.json(await libraryService.cambiarEstado(req.profile, req.game, req.body))
}

export async function quitar(req, res) {
  await libraryService.quitar(req.profile, req.game)
  res.status(204).end()
}
