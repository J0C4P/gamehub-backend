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

// auth ya verificó el token y dejó al usuario en req.user
export function me(req, res) {
  res.json({ user: req.user })
}
