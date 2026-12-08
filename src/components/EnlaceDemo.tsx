'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Demos en un servidor gratuito que se apaga cuando nadie lo usa (Render). */
export const esDemoDormilona = (url: string) => /^https:\/\/[^/]+\.onrender\.com(\/|$)/.test(url)

type Textos = { titulo: string; texto: string; lista: string; listaTexto: string; abrir: string; abrirYa: string; cerrar: string; tarda: string }

/**
 * Enlace "Probar demo". Si la demo duerme, en vez de dejar al visitante frente a una pestaña en blanco
 * muestra una pantalla de espera con un esqueleto mientras el servidor arranca, y ofrece abrirla al estar lista.
 */
export function EnlaceDemo({ href, className, textos, children }: { href: string; className?: string; textos: Textos; children: ReactNode }) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const [estado, setEstado] = useState<'cerrado' | 'esperando' | 'lista'>('cerrado')
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    if (estado !== 'esperando') return
    let vivo = true
    const reloj = setInterval(() => setSegundos((s) => s + 1), 1000)
    // Una petición "no-cors" se resuelve cuando el servidor responde: entonces ya está despierto.
    const despertar = async () => {
      for (let intento = 0; intento < 6 && vivo; intento++) {
        try {
          await fetch(href, { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(75_000) })
          if (vivo) setEstado('lista')
          return
        } catch {
          await new Promise((r) => setTimeout(r, 2000))
        }
      }
    }
    despertar()
    return () => {
      vivo = false
      clearInterval(reloj)
    }
  }, [estado, href])

  if (!esDemoDormilona(href)) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  const cerrar = () => {
    dialogo.current?.close()
    setEstado('cerrado')
    setSegundos(0)
  }
  const progreso = estado === 'lista' ? 100 : Math.min(92, Math.round((segundos / 50) * 100))

  return (
    <>
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
          e.preventDefault()
          setEstado('esperando')
          dialogo.current?.showModal()
        }}
      >
        {children}
      </a>
      <dialog ref={dialogo} className="despertar" aria-labelledby="despertar-titulo" onClose={cerrar}>
        <div className="despertar__cuerpo">
          <h2 id="despertar-titulo">{estado === 'lista' ? textos.lista : textos.titulo}</h2>
          <p>{estado === 'lista' ? textos.listaTexto : textos.texto}</p>
          <div className="despertar__barra" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progreso} aria-label={textos.titulo}>
            <span style={{ width: `${progreso}%` }} />
          </div>
          {estado === 'esperando' && segundos >= 45 && <p className="nota">{textos.tarda}</p>}
          {/* Vista previa de la pantalla de acceso mientras carga */}
          <div className="despertar__esqueleto" aria-hidden="true">
            <span className="esq" style={{ width: '40%', height: '1.1rem' }} />
            <span className="esq" style={{ width: '100%', height: '2.4rem' }} />
            <span className="esq" style={{ width: '100%', height: '2.4rem' }} />
            <span className="esq" style={{ width: '55%', height: '2.4rem' }} />
          </div>
          <div className="despertar__acciones">
            <a
              className={`boton ${estado === 'lista' ? 'boton--primario' : 'boton--secundario'}`}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => cerrar()}
            >
              {estado === 'lista' ? textos.abrir : textos.abrirYa} ↗
            </a>
            <button type="button" className="boton boton--secundario" onClick={cerrar}>
              {textos.cerrar}
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
