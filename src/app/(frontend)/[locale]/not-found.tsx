import { getLocale, getTranslations } from 'next-intl/server'
import { Pagina } from '@/components/Pagina'
import type { Locale } from '@/i18n/routing'
import { getProyectos } from '@/lib/data/public'
import { alternasDe, ruta, rutaProyecto } from '@/lib/rutas'

/** 404 con el mismo encabezado y pie del sitio, y caminos útiles en lugar de un callejón sin salida. */
export default async function NoEncontrado() {
  const locale = (await getLocale()) as Locale
  const [t, proyectos] = await Promise.all([getTranslations({ locale, namespace: 'error' }), getProyectos(locale)])
  const sugeridos = [...proyectos].sort((a, b) => Number(b.destacado) - Number(a.destacado)).slice(0, 3)
  return (
    <Pagina locale={locale} actual="/" alternas={alternasDe('/')}>
      <section className="contenedor no-encontrado">
        <p className="no-encontrado__codigo" aria-hidden="true">
          404
        </p>
        <h1>{t('noEncontrado')}</h1>
        <p className="lead">{t('explicacion')}</p>
        <div className="hero__acciones">
          <a className="boton boton--primario" href={ruta(locale, '/projects')}>
            {t('verProyectos')}
          </a>
          <a className="boton boton--secundario" href={`/${locale}`}>
            {t('volver')}
          </a>
        </div>
        {sugeridos.length > 0 && (
          <nav aria-labelledby="h-sugeridos" className="no-encontrado__sugeridos">
            <h2 id="h-sugeridos">{t('quizas')}</h2>
            <ul>
              {sugeridos.map((p) => (
                <li key={p.id}>
                  <a href={rutaProyecto(locale, p.slug)}>{p.titulo}</a>
                  {p.resumen && <span className="nota">{p.resumen}</span>}
                </li>
              ))}
            </ul>
          </nav>
        )}
      </section>
    </Pagina>
  )
}
