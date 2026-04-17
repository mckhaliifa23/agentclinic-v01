import { Hono } from 'hono'
import { Home } from './Home'
import { Agents } from './pages/Agents'
import { AgentDetail } from './pages/AgentDetail'
import { Ailments } from './pages/Ailments'
import { getDb, closeDb } from '../db/database.js'

// Initialize database
getDb()

// Graceful shutdown handlers
function shutdown(signal: string) {
  console.log(`\nReceived ${signal}, closing database connection...`)
  closeDb()
  process.exit(0)
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

export const app = new Hono()

app.get('/', (c) => {
  return c.html(<Home />)
})

app.get('/agents', (c) => {
  return c.html(<Agents />)
})

app.get('/agents/:id', (c) => {
  const id = c.req.param('id')
  return c.html(<AgentDetail id={id} />)
})

app.get('/ailments', (c) => {
  return c.html(<Ailments />)
})
