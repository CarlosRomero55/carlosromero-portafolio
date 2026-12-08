import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import type { Locale } from '@/i18n/routing'
import { getProyecto } from '@/lib/data/public'

const SLUG = /^[a-z0-9-]{1,120}$/

/**
 * Comprueba que el caso exista ANTES del esqueleto de carga (loading.tsx), para que un slug
 * inexistente responda 404 de verdad y no 200. getProyecto está en caché: no duplica consultas.
 */
export default async function LayoutCaso({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!SLUG.test(slug) || !(await getProyecto(locale as Locale, slug))) notFound()
  return children
}
