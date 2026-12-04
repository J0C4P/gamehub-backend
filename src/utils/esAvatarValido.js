import { esUrlWeb } from './esUrlWeb.js'

// El front achica la imagen antes de enviarla. El tope queda por debajo
// de los 100 kb que acepta express.json()
const MAX_CARACTERES = 90_000
const IMAGEN_BASE64 = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/

// También se aceptan direcciones web: son los avatares cargados antes
export function esAvatarValido(texto) {
  if (texto.startsWith('data:')) {
    return texto.length <= MAX_CARACTERES && IMAGEN_BASE64.test(texto)
  }

  return esUrlWeb(texto)
}
