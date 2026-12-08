import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import type { ServicioPublico } from '@/lib/data/public'
import { ruta, rutaProyecto } from '@/lib/rutas'
import { textosDespertar } from '@/lib/textosDespertar'
import { EnlaceDemo } from './EnlaceDemo'
import { Icono } from './Icono'

/** Área del formulario de contacto que corresponde a cada tipo de servicio. */
const AREA_POR_ICONO: Record<string, string> = { grafico: 'bi', base: 'ingenieria', rayo: 'automatizacion', pantalla: 'sistema', caja: 'sistema', web: 'web' }

export async function TarjetaServicio({ locale, s, encabezado = 'h3' }: { locale: Locale; s: ServicioPublico; encabezado?: 'h2' | 'h3' }) {
  const t = await getTranslations({ locale, namespace: 'servicios' })
  const despertar = await textosDespertar(locale)
  const Titulo = encabezado
  const cian = s.icono === 'base' || s.icono === 'pantalla'
  return (
    <article className="tarjeta-base sv" data-servicio={s.id}>
      <div className="sv__cabeza">
        <span className={`sv__icono${cian ? ' sv__icono--cian' : ''}`}>
          <Icono nombre={s.icono} />
        </span>
        <Titulo>{s.nombre}</Titulo>
      </div>
      <p className="sv__dolor">
        {s.dolor && (
          <>
            <q>{s.dolor}</q>{' '}
          </>
        )}
        {s.descripcion}
      </p>
      {s.entregables.length > 0 && (
        <div>
          <p className="sv__etiqueta">{t('queEntrego')}</p>
          <ul className="sv__entregables">
            {s.entregables.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      )}
      {s.herramientas.length > 0 && (
        <ul className="chips">
          {s.herramientas.map((h) => (
            <li className="chip" key={h}>
              {h}
            </li>
          ))}
        </ul>
      )}
      <div className="sv__pie">
        {s.estado === 'proximamente' || (!s.ejemplo && !s.demoUrl) ? (
          <>
            <span className="nota">{t('enPreparacion')}</span>
            <span className="proximamente">{t('proximamente')}</span>
          </>
        ) : (
          <>
            <span className="nota">{s.ejemplo ? t('ejemplo', { titulo: s.ejemplo.titulo }) : ''}</span>
            <span className="sv__enlaces">
              {s.demoUrl ? (
                <EnlaceDemo href={s.demoUrl} textos={despertar}>
                  {t('probarDemo')} ↗
                </EnlaceDemo>
              ) : (
                s.ejemplo && <a href={rutaProyecto(locale, s.ejemplo.slug)}>{t('verCaso')}</a>
              )}
              <a className="sv__cotizar" href={`${ruta(locale, '/contact')}?area=${AREA_POR_ICONO[s.icono] ?? 'otro'}`}>
                {t('cotizar')}
              </a>
            </span>
          </>
        )}
      </div>
    </article>
  )
}
