import { getTranslations } from 'next-intl/server'
import { getArticulo } from '@/lib/data/public'
import { dominio, imagenOg } from '@/lib/og'
import { CABECERAS, idioma, sinPng } from '../../../comun'

/** /compartir/articulo/es/<slug>.png: título del artículo. */
export async function GET(_: Request, { params }: { params: Promise<{ locale: string; archivo: string }> }) {
  const { locale: l, archivo } = await params
  const locale = idioma(l)
  const slug = sinPng(archivo)
  const a = locale && slug ? await getArticulo(locale, slug) : null
  if (!locale || !a) return new Response('No encontrado', { status: 404 })
  const t = await getTranslations({ locale, namespace: 'og' })
  const img = await imagenOg({ sobretitulo: t('articulo'), titulo: a.titulo, pie: dominio() })
  for (const [k, v] of Object.entries(CABECERAS)) img.headers.set(k, v)
  return img
}
