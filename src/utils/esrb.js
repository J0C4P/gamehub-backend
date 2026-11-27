// Clasificaciones ESRB (slugs de RAWG), de menor a mayor restricción
export const ESRB = ['everyone', 'everyone-10-plus', 'teen', 'mature', 'adults-only']

// Hasta qué clasificación ve cada tipo de perfil
export const LIMITE_POR_TIPO = {
  infantil: 'everyone-10-plus',
  adolescente: 'teen',
  adulto: 'adults-only',
}

export const TIPOS_PERFIL = Object.keys(LIMITE_POR_TIPO)
