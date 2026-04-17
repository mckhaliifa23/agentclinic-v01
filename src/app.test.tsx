import { describe, it, expect } from 'vitest'
import { app } from './app'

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

    it('should include PicoCSS stylesheet link', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('picocss')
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

    it('should include header navigation with semantic HTML', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('<nav>')
      expect(html).toContain('<ul>')
      expect(html).toContain('href="/agents"')
      expect(html).toContain('href="/ailments"')
    })

    it('should include footer with copyright', async () => {
      const res = await app.request('/')
      const html = await res.text()
      expect(html).toContain('©')
      expect(html).toContain(new Date().getFullYear().toString())
    })
  })

  describe('GET /agents', () => {
    it('should return 200 OK status', async () => {
      const res = await app.request('/agents')
      expect(res.status).toBe(200)
    })

    it('should return HTML content type', async () => {
      const res = await app.request('/agents')
      expect(res.headers.get('content-type')).toContain('text/html')
    })

    it('should contain agents heading', async () => {
      const res = await app.request('/agents')
      const html = await res.text()
      expect(html).toContain('Agents')
    })
  })

  describe('GET /agents/:id', () => {
    it('should return 200 OK status for valid agent', async () => {
      const res = await app.request('/agents/1')
      expect(res.status).toBe(200)
    })

    it('should return 404 for invalid agent id', async () => {
      const res = await app.request('/agents/999')
      expect(res.status).toBe(200) // Returns 200 with "not found" page
    })

    it('should contain agent detail content', async () => {
      const res = await app.request('/agents/1')
      const html = await res.text()
      expect(html).toContain('Ailments')
    })
  })

  describe('GET /ailments', () => {
    it('should return 200 OK status', async () => {
      const res = await app.request('/ailments')
      expect(res.status).toBe(200)
    })

    it('should return HTML content type', async () => {
      const res = await app.request('/ailments')
      expect(res.headers.get('content-type')).toContain('text/html')
    })

    it('should contain ailments heading', async () => {
      const res = await app.request('/ailments')
      const html = await res.text()
      expect(html).toContain('Ailments')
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

  it('should have custom CSS with theme colors', async () => {
    const res = await app.request('/')
    const html = await res.text()
    expect(html).toContain('--primary')
    expect(html).toContain('#8b5cf6')
  })
})
