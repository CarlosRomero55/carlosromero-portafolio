import { expect, test } from '@playwright/test'

test.describe('vista previa al compartir', () => {
  test('cada página apunta a una imagen PNG propia que existe', async ({ page, request }) => {
    for (const [ruta, esperada] of [
      ['/es', '/compartir/es.png'],
      ['/en', '/compartir/en.png'],
      ['/es/proyectos/sistema-escolar', '/compartir/proyecto/es/sistema-escolar.png'],
      ['/es/articulos/cuando-las-fuentes-no-coinciden', '/compartir/articulo/es/cuando-las-fuentes-no-coinciden.png'],
    ]) {
      await page.goto(ruta)
      const url = await page.locator('meta[property="og:image"]').first().getAttribute('content')
      expect(url).toContain(esperada)
      const r = await request.get(new URL(url!).pathname)
      expect(r.status()).toBe(200)
      expect(r.headers()['content-type']).toContain('image/png')
    }
  })

  test('una imagen de algo que no existe da 404', async ({ request }) => {
    expect((await request.get('/compartir/proyecto/es/no-existe.png')).status()).toBe(404)
    expect((await request.get('/compartir/de.png')).status()).toBe(404)
  })

  test('la página 404 tiene encabezado y caminos para seguir', async ({ page }) => {
    const r = await page.goto('/es/esto-no-existe')
    expect(r?.status()).toBe(404)
    await expect(page.locator('h1')).toHaveText('Esta página no existe')
    await expect(page.locator('.encabezado')).toBeVisible()
    await expect(page.locator('.no-encontrado__sugeridos a').first()).toBeVisible()
  })
})
