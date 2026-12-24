// [2026-12-24, MARKETING WEB] VERSIÓN DE LOS VÍDEOS QUE SE REEMPLAZAN CON EL MISMO NOMBRE.
//
// Marketing mandó los 11 vídeos verticales de nuevo (con una toma del museo
// subacuático y el texto final «All footage filmed in our tour area»), con el
// mismo nombre y la misma ruta. El .htaccess cachea los .mp4 un año
// (`ExpiresDefault "access plus 1 year"`) y la CDN de Hostinger también: sin
// cambiar la URL, quien ya los vio seguiría viendo el viejo. Por eso cada
// vídeo reemplazado lleva `?v=N` en la URL.
//
// Si Marketing vuelve a mandar uno con el mismo nombre: subir su número aquí.
// La clave es la ruta SIN versión (es también la clave de VIDEOS_SEO).
const VERSION_VIDEO: Record<string, number> = {
  '/video/private-boats.mp4': 2,
  '/video/eventos/party-boat-galeria.mp4': 2,
  '/video/eventos/weddings-reel.mp4': 2,
  '/video/reels-producto/first-time-snorkel.mp4': 2,
  '/video/reels-producto/four-hours.mp4': 2,
  '/video/reels-producto/honey-moon.mp4': 2,
  '/video/reels-producto/in-their-words.mp4': 2,
  '/video/reels-producto/no-worries.mp4': 2,
  '/video/reels-producto/private-boats-mice.mp4': 2,
  '/video/reels-producto/reggies-review.mp4': 2,
  '/video/reels-producto/upcoming-wedding.mp4': 2,
}

/** URL del vídeo con su `?v=N` si se reemplazó con el mismo nombre. */
export function videoV(src: string): string {
  const v = VERSION_VIDEO[src]
  return v ? `${src}?v=${v}` : src
}

/** Ruta sin `?v=…` (para buscar el vídeo en tablas indexadas por ruta). */
export function sinVersion(src: string): string {
  const i = src.indexOf('?')
  return i === -1 ? src : src.slice(0, i)
}
