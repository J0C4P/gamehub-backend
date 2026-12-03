import * as gameService from '../services/gameService.js'

export async function listar(req, res) {
  res.json(await gameService.listarTodos(req.filtros))
}

export function obtener(req, res) {
  res.json(req.game)
}

export async function listarParaPerfil(req, res) {
  res.json(await gameService.listarParaPerfil(req.profile, req.filtros))
}

export async function listarDesarrolladores(req, res) {
  res.json(await gameService.listarDesarrolladores(req.profile))
}

export function obtenerParaPerfil(req, res) {
  gameService.comprobarEdad(req.profile, req.game)
  res.json(req.game)
}

export async function crear(req, res) {
  res.status(201).json(await gameService.crear(req.body))
}

export async function actualizar(req, res) {
  res.json(await gameService.actualizar(req.game, req.body))
}

export async function eliminar(req, res) {
  await gameService.eliminar(req.game)
  res.status(204).end()
}
