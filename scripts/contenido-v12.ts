/**
 * Contenido v12 (7 dic 2026): ícono propio (globo) para el servicio "Diseño de páginas web".
 * Solo cambia el ícono si todavía tiene el que puso v8 ('pantalla'); si lo cambiaste en el panel, no lo toca.
 * Uso: pnpm contenido:v12
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const NOMBRE = 'Diseño de páginas web'

async function main() {
  const payload = await getPayload({ config })
  const s = (
    await payload.find({ collection: 'servicios', locale: 'es', where: { nombre: { equals: NOMBRE } }, limit: 1, depth: 0 })
  ).docs[0] as unknown as { id: number; icono?: string } | undefined

  if (!s) console.log(`No existe el servicio "${NOMBRE}". Nada que hacer.`)
  else if (s.icono !== 'pantalla') console.log(`"${NOMBRE}" ya tiene el ícono "${s.icono}". No se toca.`)
  else {
    await payload.update({ collection: 'servicios', id: s.id, locale: 'es', data: { icono: 'web' } as never })
    console.log(`"${NOMBRE}": ícono cambiado a "web" (globo).`)
  }
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
