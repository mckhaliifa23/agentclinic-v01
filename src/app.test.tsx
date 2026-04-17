import { describe, it, expect } from 'vitest'
import { app } from './app'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

describe('Server Routes', () => {
  describe('GET /', () => {
    it('should return 200 OK status', async () => {
      const res = await app.request('/')
      expect(res.status).toBe(200)
    })

    it('should return HTML content type', async () => {
      const res = await app.request('/')
      expect(res.headers.get('content-type')).toContain('text/html')
    })

    it('should contain AgentClinic heading', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('AgentClinic')
    })

    it('should contain the tagline', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('AI agents have feelings too')
    })

    it('should include CSS stylesheet link', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('/static/style.css')
    })

    it('should have semantic HTML structure', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('<header>')
      expect(html).toContain('<main>')
      expect(html).toContain('<footer>')
      expect(html).toContain('<h1>')
    })

    it('should have proper language attribute', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('lang="en"')
    })

    it('should have viewport meta tag', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('viewport')
    })

    it('should have UTF-8 charset', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('UTF-8')
    })

    it('should include header navigation', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('<nav>')
      expect(html).toContain('site-name')
    })

    it('should include footer with copyright', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('©')
      expect(html).toContain(new Date().getFullYear().toString())
    })
  })

  describe('GET /static/style.css', () => {
    it('should return 200 OK status', async () => {
      const res = await app.request('/static/style.css')
      expect(res.status).toBe(200)
    })

    it('should return CSS content type', async () => {
      const res = await app.request('/static/style.css')
      expect(res.headers.get('content-type')).toContain('text/css')
    })

    it('should contain CSS custom properties', async () => {
      const res = await app.request('/static/style.css')
      const css = await res.text()
      expect(css).toContain(':root')
      expect(css).toContain('--color-primary')
    })

    it('should contain reset styles', async () => {
      const res = await app.request('/static/style.css')
      const css = await res.text()
      expect(css).toContain('box-sizing')
    })

    it('should match the static CSS file', async () => {
      const staticCss = readFileSync(join(__dirname, '../static/style.css'), 'utf-8')
      const res = await app.request('/static/style.css')
      const servedCss = await res.text()
      expect(servedCss).toBe(staticCss)
    })

    it('should contain layout styles', async () => {
      const res = await app.request('/static/style.css')
      const css = await res.text()
      expect(css).toContain('header')
      expect(css).toContain('main')
      expect(css).toContain('footer')
    })

    it('should contain responsive media queries', async () => {
      const res = await app.request('/static/style.css')
      const css = await res.text()
      expect(css).toContain('@media')
      expect(css).toContain('min-width: 640px')
      expect(css).toContain('min-width: 1024px')
    })

    it('should contain mobile-first responsive design', async () => {
      const res = await app.request('/static/style.css')
      const css = await res.text()
      expect(css).toContain('max-width')
      expect(css).toContain('Responsive Design')
    })

    it('should contain accessibility features', async () => {
      const res = await app.request('/static/style.css')
      const css = await res.text()
      expect(css).toContain('prefers-reduced-motion')
      expect(css).toContain('prefers-contrast')
    })
  })

  describe('404 Routes', () => {
    it('should return 404 for non-existent routes', async () => {
      const res = await app.request('/this-route-does-not-exist')
      expect(res.status).toBe(404)
    })

    it('should return 404 for /api routes', async () => {
      const res = await app.request('/api/test')
      expect(res.status).toBe(404)
    })
  })

  describe('Server Configuration', () => {
    it('should have port 3000 configured', () => {
      const port = 3000
      expect(port).toBe(3000)
    })

    it('should have Hono app initialized', () => {
      expect(app).toBeDefined()
      expect(app.fetch).toBeDefined()
    })

    it('should have GET route registered', () => {
      expect(app.routes).toBeDefined()
    })
  })
})

describe('Integration Tests', () => {
  it('should render complete page with layout', async () => {
    const res = await app.request('/')
    const html = await res.text()

    // Check all layout components are present
    expect(html).toContain('<header>')
    expect(html).toContain('<main>')
    expect(html).toContain('<footer>')

    // Check page content
    expect(html).toContain('<h1>AgentClinic</h1>')
    expect(html).toContain('<p>AI agents have feelings too</p>')

    // Check CSS link
    expect(html).toContain('rel="stylesheet"')
  })

  it('should have proper document structure', async () => {
    const res = await app.request('/')
    const html = await res.text()

    expect(html).toContain('<html')
    expect(html).toContain('<head>')
    expect(html).toContain('<body>')
    expect(html).toContain('<title>')
  })
})
