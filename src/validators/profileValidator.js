import { TIPOS_PERFIL } from '../utils/esrb.js'
import { esAvatarValido } from '../utils/esAvatarValido.js'

// Sirve para crear (POST) y para reemplazar (PUT)
export function validarPerfil(req, res, next) {
  const { nombre, tipo, avatar = '' } = req.body ?? {}
  const errors = {}

  if (typeof nombre !== 'string' || !nombre.trim() || nombre.trim().length > 30) {
    errors.nombre = 'El nombre es obligatorio y admite hasta 30 caracteres'
  }

  if (!TIPOS_PERFIL.includes(tipo)) {
    errors.tipo = `El tipo debe ser: ${TIPOS_PERFIL.join(', ')}`
  }

  if (typeof avatar !== 'string' || (avatar !== '' && !esAvatarValido(avatar))) {
    errors.avatar = 'El avatar debe ser una imagen JPG, PNG o WEBP liviana'
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Datos inválidos', errors })
  }

  // Solo pasan estos campos: no se puede cambiar el dueño desde el body
  req.body = { nombre: nombre.trim(), tipo, avatar }
  next()
}
