export function esUrlWeb(texto) {
  return URL.canParse(texto) && ['http:', 'https:'].includes(new URL(texto).protocol)
}
