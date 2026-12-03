import * as ecs from '@8thwall/ecs'

const URL_DESTINO = 'https://www.udenar.edu.co/ocara/admisiones/'
const ID = 'inre-nota-permanente'

const pintar = (): boolean => {
  if (typeof document === 'undefined' || !document.body) return false
  if (document.getElementById(ID)) return true

  const el = document.createElement('div')
  el.id = ID
  el.style.position = 'fixed'
  el.style.left = '50%'
  el.style.bottom = '24px'
  el.style.transform = 'translateX(-50%)'
  el.style.zIndex = '2147483647'
  el.style.maxWidth = '320px'
  el.style.width = 'calc(100% - 40px)'
  el.style.padding = '14px 16px'
  el.style.borderRadius = '14px'
  el.style.background = 'rgba(20,16,32,0.94)'
  el.style.color = '#ffffff'
  el.style.font = '14px/1.45 system-ui, sans-serif'
  el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.55)'
  el.style.border = '1px solid rgba(255,255,255,0.22)'
  el.style.textAlign = 'center'
  el.style.pointerEvents = 'auto'

  const titulo = document.createElement('div')
  titulo.textContent = 'Inscríbete aquí'
  titulo.style.font = '600 16px/1.3 system-ui, sans-serif'
  titulo.style.marginBottom = '6px'
  el.appendChild(titulo)

  const link = document.createElement('a')
  link.href = URL_DESTINO
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.textContent = 'udenar.edu.co/ocara/admisiones'
  link.style.color = '#9ad0ff'
  link.style.textDecoration = 'underline'
  link.style.wordBreak = 'break-all'
  el.appendChild(link)

  document.body.appendChild(el)
  return true
}

const asegurar = (intentos: number): void => {
  if (pintar()) return
  if (intentos < 120) {
    window.setTimeout(() => asegurar(intentos + 1), 200)
  }
}

const arrancar = (): void => {
  asegurar(0)
  window.addEventListener('load', () => asegurar(0))
  window.setTimeout(() => asegurar(0), 1500)
  window.setTimeout(() => asegurar(0), 4000)
}

ecs.registerComponent({
  name: 'nota-permanente',
  add: () => {
    arrancar()
  },
})
