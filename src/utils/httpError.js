// Error con código HTTP: errorHandler lo convierte en la respuesta
export function httpError(status, message) {
  const error = new Error(message)
  error.status = status
  return error
}
