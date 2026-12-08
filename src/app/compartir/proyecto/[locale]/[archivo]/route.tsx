import { getTranslations } from 'next-intl/server'
import { getProyecto } from '@/lib/data/public'
import { dominio, imagenOg } from '@/lib/og'
import { CABECERAS, idioma, sinPng } from '../../../comun'

/** /compartir/proyecto/es/<slug>.png: título del caso y sus cifras clave. */
export async function GET(_: Request, { params }: { params: Promise<{ locale: string; archivo: string }> }) {
  const { locale: l, archivo } = await params
  const locale = idioma(l)
  const slug = sinPng(archivo)
  const p = locale && slug ? await getProyecto(locale, slug) : null
  if (!locale || !p) return new Response('No encontrado', { status: 404 })
  const t = await getTranslations({ locale, namespace: 'og' })
  const img = await imagenOg({ sobretitulo: t('caso'), titulo: p.titulo, cifras: p.destacados, pie: dominio() })
  for (const [k, v] of Object.entries(CABECERAS)) img.headers.set(k, v)
  return img
}
