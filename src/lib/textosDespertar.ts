import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'

/** Textos de la pantalla "Despertando la demo" (se pasan al componente de cliente ya traducidos). */
export async function textosDespertar(locale: Locale) {
  const t = await getTranslations({ locale, namespace: 'despertar' })
  return { titulo: t('titulo'), texto: t('texto'), lista: t('lista'), listaTexto: t('listaTexto'), abrir: t('abrir'), abrirYa: t('abrirYa'), cerrar: t('cerrar'), tarda: t('tarda') }
}
