import '@fontsource/fira-code/500.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/archivo/wdth.css'
import '@/styles/global.css'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { ReactNode } from 'react'
import { routing, type Locale } from '@/i18n/routing'

export const viewport: Viewport = { themeColor: '#0d1117', colorScheme: 'dark' }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}
  const t = await getTranslations({ locale, namespace: 'meta' })
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: { default: t('sitio'), template: `%s · Carlos Romero` },
    description: t('descripcion'),
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/favicon.ico', sizes: '48x48' },
      ],
      apple: '/apple-icon.png',
    },
    robots: process.env.NEXT_PUBLIC_NOINDEX === 'true' ? { index: false, follow: false } : undefined,
    // Google Search Console: código del método "Etiqueta HTML" (no es secreto). Variable en Vercel.
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  }
}

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale as Locale)
  const t = await getTranslations({ locale, namespace: 'nav' })

  return (
    <html lang={locale}>
      <body>
        <a className="saltar" href="#contenido">
          {t('saltar')}
        </a>
        {children}
        {/* Fase 6: estadísticas sin cookies. Se activa con NEXT_PUBLIC_ANALYTICS=true en Vercel. */}
        {process.env.NEXT_PUBLIC_ANALYTICS === 'true' && <Analytics />}
      </body>
    </html>
  )
}
