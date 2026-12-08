import { getTranslations } from 'next-intl/server'
import { dominio, imagenOg } from '@/lib/og'
import { CABECERAS, idioma, sinPng } from '../comun'

/** /compartir/es.png y /compartir/en.png: vista previa general del sitio. */
export async function GET(_: Request, { params }: { params: Promise<{ archivo: string }> }) {
  const locale = idioma(sinPng((await params).archivo) ?? '')
  if (!locale) return new Response('No encontrado', { status: 404 })
  const t = await getTranslations({ locale, namespace: 'og' })
  const img = await imagenOg({ sobretitulo: t('rol'), titulo: t('promesa'), pie: dominio() })
  for (const [k, v] of Object.entries(CABECERAS)) img.headers.set(k, v)
  return img
}
