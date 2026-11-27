const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validarCredenciales(req, res, next) {
  // En Express 5, req.body es undefined si la petición no trae JSON
  const { email, password } = req.body ?? {}
  const errors = {}

  // Exigir texto impide que lleguen objetos como { "$ne": null } a la consulta
  if (typeof email !== 'string' || !formatoEmail.test(email.trim())) {
    errors.email = 'Ingresa un email válido'
  }

  // bcrypt solo usa los primeros 72 bytes de la contraseña
  if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
    errors.password = 'La contraseña debe tener entre 8 y 72 caracteres'
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Datos inválidos', errors })
  }

  req.body.email = email.trim().toLowerCase()
  next()
}
