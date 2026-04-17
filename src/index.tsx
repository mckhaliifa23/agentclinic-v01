import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { Home } from './Home'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const css = readFileSync(join(__dirname, '../static/style.css'), 'utf-8')

const app = new Hono()

app.get('/', (c) => {
  return c.html(<Home />)
})

app.get('/static/style.css', (c) => {
  return c.text(css, 200, {
    'Content-Type': 'text/css; charset=utf-8'
  })
})

const port = 3000

console.log(`Starting server on port ${port}`)

serve({
  fetch: app.fetch,
  port: port
})
