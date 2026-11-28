import * as importService from '../services/importService.js'

export async function buscar(req, res) {
  res.json(await importService.buscar(req.busqueda))
}

export async function importar(req, res) {
  res.status(201).json(await importService.importar(req.body.externalId))
}
