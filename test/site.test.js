import assert from 'node:assert/strict'
import { test } from 'node:test'

test('el servidor entrega la página y el JavaScript compilado de React', async () => {
  const baseUrl = process.env.SITE_URL ?? 'http://127.0.0.1:8080'
  const page = await fetch(baseUrl, { signal: AbortSignal.timeout(5000) })
  assert.equal(page.status, 200)
  const html = await page.text()
  assert.match(html, /<title>Gimnasio GYM<\/title>/)
  assert.match(html, /<div id="root"><\/div>/)

  const entry = html.match(/<script\b[^>]*\bsrc="([^"]+)"/)?.[1]
  assert.ok(entry, 'La página debe incluir el módulo compilado')
  const asset = await fetch(new URL(entry, baseUrl), { signal: AbortSignal.timeout(5000) })
  assert.equal(asset.status, 200)
  assert.match(asset.headers.get('content-type') ?? '', /javascript/)
  assert.match(await asset.text(), /Horarios de entrenamiento/)
})
