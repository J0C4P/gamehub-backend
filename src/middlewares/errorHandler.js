export function rutaNoEncontrada(req, res) {
  res.status(404).json({ message: 'Ruta no encontrada' })
}

// Express reconoce un manejador de errores por sus cuatro parámetros
export function errorHandler(err, req, res, next) {
  const status = err.status || 500
  if (status === 500) console.error(err)
  const message = status === 500 ? 'Error interno del servidor' : err.message
  res.status(status).json({ message })
}
