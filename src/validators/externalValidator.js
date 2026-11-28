export function validarBusqueda(req, res, next) {
  const { q } = req.query

  if (typeof q !== 'string' || !q.trim() || q.trim().length > 100) {
    return res.status(400).json({
      message: 'Datos inválidos',
      errors: { q: 'La búsqueda es obligatoria y admite hasta 100 caracteres' },
    })
  }

  req.busqueda = q.trim()
  next()
}

export function validarImportacion(req, res, next) {
  const { externalId } = req.body ?? {}

  if (!Number.isSafeInteger(externalId) || externalId < 1) {
    return res.status(400).json({
      message: 'Datos inválidos',
      errors: { externalId: 'El id de RAWG debe ser un número entero positivo' },
    })
  }

  req.body = { externalId }
  next()
}
