import * as authService from '../services/authService.js'

// Express 5 envía al errorHandler los errores de funciones async: no hace falta try/catch
export async function register(req, res) {
  const sesion = await authService.registrar(req.body)
  res.status(201).json(sesion)
}

export async function login(req, res) {
  const sesion = await authService.iniciarSesion(req.body)
  res.json(sesion)
}
