/**
 * Imagen para compartir (Open Graph): 1200×630, con la identidad del sitio.
 * Solo texto y cifras ya publicadas; nada se inventa aquí.
 */
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const OG_TAMANO = { width: 1200, height: 630 }

const C = { fondo: '#0f1720', linea: '#2b3946', texto: '#eaeff4', suave: '#95a3b1', ambar: '#f2c14e', cian: '#22d3ee' }

async function fuentes() {
  const dir = join(process.cwd(), 'assets/og')
  const [normal, negrita] = await Promise.all([
    readFile(join(dir, 'archivo-latin-400-normal.woff')),
    readFile(join(dir, 'archivo-latin-700-normal.woff')),
  ])
  return [
    { name: 'Archivo', data: normal, weight: 400 as const, style: 'normal' as const },
    { name: 'Archivo', data: negrita, weight: 700 as const, style: 'normal' as const },
  ]
}

export async function imagenOg({
  sobretitulo,
  titulo,
  cifras = [],
  pie,
}: {
  sobretitulo: string
  titulo: string
  cifras?: { cifra: string; texto: string }[]
  pie: string
}) {
  const largo = titulo.length
  const tamTitulo = largo > 90 ? 46 : largo > 60 ? 54 : 64
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: C.fondo,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
          fontFamily: 'Archivo',
          color: C.texto,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 22, height: 22, borderRadius: 4, background: C.ambar }} />
          <div style={{ fontSize: 30, fontWeight: 700 }}>Carlos Romero</div>
          <div style={{ fontSize: 26, color: C.cian, marginLeft: 12 }}>{sobretitulo}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: tamTitulo,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -1.5,
              maxWidth: 1020,
            }}
          >
            {titulo}
          </div>
          <div style={{ width: 120, height: 8, borderRadius: 4, background: C.ambar, marginTop: 28 }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderTop: `1px solid ${C.linea}`, paddingTop: 28 }}>
          <div style={{ display: 'flex', gap: 56 }}>
            {cifras.slice(0, 3).map((c) => (
              <div key={c.cifra + c.texto} style={{ display: 'flex', flexDirection: 'column', maxWidth: 260 }}>
                <div style={{ fontSize: 40, fontWeight: 700, color: C.ambar }}>{c.cifra}</div>
                <div style={{ fontSize: 20, color: C.suave, lineHeight: 1.3 }}>{c.texto}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 22, color: C.suave }}>{pie}</div>
        </div>
      </div>
    ),
    { ...OG_TAMANO, fonts: await fuentes() },
  )
}

export function dominio(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/^https?:\/\//, '').replace(/\/$/, '')
}
