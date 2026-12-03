import * as reviewService from '../services/reviewService.js'

export async function listar(req, res) {
  res.json(await reviewService.listar(req.profile, req.game))
}

export async function crear(req, res) {
  res.status(201).json(await reviewService.crear(req.profile, req.game, req.body))
}

export async function actualizar(req, res) {
  res.json(await reviewService.actualizar(req.profile, req.game, req.body))
}

export async function quitar(req, res) {
  await reviewService.quitar(req.profile, req.game)
  res.status(204).end()
}

export async function moderar(req, res) {
  await reviewService.moderar(req.params.reviewId)
  res.status(204).end()
}
