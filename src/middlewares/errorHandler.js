export function rutaNoEncontrada(req, res) {
  res.status(404).json({ message: 'Ruta no encontrada' })
}

// Express reconoce un manejador de errores por sus cuatro parámetros
export function errorHandler(err, req, res, next) {
  // 11000: MongoDB rechazó un valor repetido en un índice único
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Ese registro ya existe' })
  }

  const status = err.status || 500
  if (status === 500) console.error(err)
  const message = status === 500 ? 'Error interno del servidor' : err.message
  res.status(status).json({ message })
}
