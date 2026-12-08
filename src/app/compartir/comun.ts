import { hasLocale } from 'next-intl'
import { routing, type Locale } from '@/i18n/routing'

/** "pork-to-china.png" → "pork-to-china"; null si no termina en .png o trae caracteres raros. */
export function sinPng(archivo: string): string | null {
  const m = /^([a-z0-9-]{1,120})\.png$/.exec(archivo)
  return m ? m[1] : null
}

export function idioma(valor: string): Locale | null {
  return hasLocale(routing.locales, valor) ? (valor as Locale) : null
}

export const CABECERAS = { 'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800' }
