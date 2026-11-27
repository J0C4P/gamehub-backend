import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { env } from '../config/env.js'
import { httpError } from '../utils/httpError.js'

const RONDAS_HASH = 10

// Lista explícita de lo que puede salir hacia el front (nunca el hash)
function datosPublicos(user) {
  return { id: user.id, email: user.email, role: user.role }
}

function crearSesion(user) {
  const token = jwt.sign({ id: user.id, role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  })
  return { user: datosPublicos(user), token }
}

// Solo recibe email y password: un "role" enviado en el body se ignora
export async function registrar({ email, password }) {
  if (await User.exists({ email })) {
    throw httpError(409, 'Ya existe una cuenta con ese email')
  }

  const hash = await bcrypt.hash(password, RONDAS_HASH)
  const user = await User.create({ email, password: hash })
  return crearSesion(user)
}

export async function iniciarSesion({ email, password }) {
  const user = await User.findOne({ email }).select('+password')
  const esValida = user && (await bcrypt.compare(password, user.password))

  // Mismo mensaje en ambos casos: no revela qué emails están registrados al entrar
  if (!esValida) {
    throw httpError(401, 'Email o contraseña incorrectos')
  }

  return crearSesion(user)
}
