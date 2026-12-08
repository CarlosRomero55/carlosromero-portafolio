import { expect, test } from '@playwright/test'

test.describe('proyectos, casos y catálogo', () => {
  test('el simulador recalcula el impacto al mover el precio', async ({ page }) => {
    await page.goto('/es/proyectos/shrimp-intelligence-ecuador')
    const impacto = page.locator('[data-impacto]')
    await expect(impacto).toHaveText('−314 M') // −10 % por defecto, igual que el dashboard
    const precio = page.getByLabel('Precio que paga China')
    await precio.fill('-20')
    await expect(impacto).toHaveText('−627 M')
    await precio.fill('0')
    await expect(impacto).toHaveText('0 M')
  })

  test('la página del caso tiene resumen, proceso, hallazgos y ficha técnica', async ({ page }) => {
    await page.goto('/es/proyectos/shrimp-intelligence-ecuador')
    await expect(page.locator('h1')).toContainText('China compra la mitad')
    for (const s of ['resumen', 'contexto', 'que-hice', 'que-encontre', 'simulador', 'decisiones']) {
      await expect(page.locator(`[data-section="${s}"]`)).toHaveCount(1)
    }
    await expect(page.getByRole('complementary', { name: 'Ficha técnica' })).toContainText('104 meses')
    await expect(page.locator('figcaption', { hasText: 'DATOS SIMULADOS de una finca ficticia' })).toBeVisible()
  })

  test('los filtros de proyectos separan datos y sistemas web', async ({ page }) => {
    await page.goto('/es/proyectos?tipo=web')
    await expect(page.locator('[data-proyecto]')).toHaveCount(4)
    await expect(page.locator('[data-proyecto="sistema-escolar"]')).toBeVisible()
    await expect(page.locator('[data-proyecto="inventario-punto-de-venta"]')).toBeVisible()
    await page.goto('/es/proyectos?tipo=datos')
    await expect(page.locator('[data-proyecto="shrimp-intelligence-ecuador"]')).toBeVisible()
    await expect(page.locator('[data-proyecto="sistema-escolar"]')).toHaveCount(0)
    await page.goto('/es/proyectos?tipo=<script>')
    await expect(page.locator('[data-proyecto]')).toHaveCount(7)
  })

  test('toda la tarjeta lleva al caso y el enlace de demo abre aparte', async ({ page }) => {
    test.skip(test.info().project.name !== 'escritorio')
    await page.goto('/es/proyectos')
    const tarjeta = page.locator('[data-proyecto="sistema-escolar"]')
    await expect(tarjeta.getByRole('link', { name: /Probar demo/ })).toHaveAttribute('href', 'https://escuela-demo.onrender.com')
    // Clic en la imagen de la tarjeta (no en el título): la tarjeta entera es clicable.
    await tarjeta.click({ position: { x: 40, y: 40 } })
    await expect(page).toHaveURL(/\/es\/proyectos\/sistema-escolar$/)
  })

  test('el catálogo agrupa servicios y marca los que están en preparación', async ({ page }) => {
    await page.goto('/es/servicios')
    await expect(page.locator('[data-grupo="datos"] [data-servicio]')).toHaveCount(3)
    await expect(page.locator('[data-grupo="sistemas"] [data-servicio]')).toHaveCount(3)
    await expect(page.getByText('PRÓXIMAMENTE')).toHaveCount(1)
    await expect(page.locator('[data-grupo="sistemas"]').getByRole('link', { name: /Probar demo/ })).toHaveCount(3)
  })

  test('el caso trae vista previa para compartir (og:image)', async ({ request }) => {
    const html = await (await request.get('/es/proyectos/shrimp-intelligence-ecuador')).text()
    // PNG generado con el título y las cifras del caso (LinkedIn no muestra bien WebP).
    expect(html).toMatch(/<meta property="og:image" content="[^"]*\/compartir\/proyecto\/es\/shrimp-intelligence-ecuador\.png"/)
  })

  test('Pork to China cuenta su historia en 6 pasos, con datos accesibles y fuentes', async ({ page }) => {
    await page.goto('/es/proyectos/pork-to-china')
    await expect(page.locator('.hp-paso')).toHaveCount(6)
    await expect(page.locator('.hp-paso .sr-only table')).toHaveCount(6)
    await expect(page.locator('.hp-fuente')).toHaveCount(7)
    await expect(page.locator('.hp-disparadores li')).toHaveCount(5)
    await expect(page.getByText('24 escenarios', { exact: false }).first()).toBeVisible()
    await page.goto('/en/projects/pork-to-china')
    await expect(page.getByRole('heading', { name: 'The story in 6 charts' })).toBeVisible()
  })
})

test('demo en servidor que duerme: muestra la pantalla de espera en vez de una pestaña en blanco', async ({ page }) => {
  await page.goto('/es/proyectos/sistema-escolar')
  await page.locator('.caso-acciones a', { hasText: 'Probar demo' }).click()
  const d = page.locator('dialog.despertar')
  await expect(d).toBeVisible()
  await expect(d.locator('h2')).toHaveText(/Despertando la demo|La demo está lista/)
  await expect(d.getByRole('progressbar')).toBeVisible()
  await d.getByRole('button', { name: 'Cerrar' }).click()
  await expect(d).toBeHidden()
})
