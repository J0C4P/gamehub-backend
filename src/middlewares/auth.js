import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { env } from '../config/env.js'
import { httpError } from '../utils/httpError.js'

// Autenticación: ¿quién hace la petición?
export async function auth(req, res, next) {
  // Se espera el encabezado "Authorization: Bearer <token>"
  const [esquema, token] = (req.headers.authorization ?? '').split(' ')
  if (esquema !== 'Bearer' || !token) {
    throw httpError(401, 'Debes iniciar sesión')
  }

  let payload
  try {
    // Falla si la firma no coincide o si el token venció
    payload = jwt.verify(token, env.jwtSecret)
  } catch {
    throw httpError(401, 'Sesión inválida o vencida')
  }

  // Se consulta la base: un usuario borrado o con otro rol se refleja al instante
  const user = await User.findById(payload.id)
  if (!user) {
    throw httpError(401, 'Sesión inválida o vencida')
  }

  req.user = { id: user.id, email: user.email, role: user.role }
  next()
}
