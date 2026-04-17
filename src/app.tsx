import { Hono } from 'hono'
import { Home } from './Home'
import { Agents } from './pages/Agents'
import { AgentDetail } from './pages/AgentDetail'
import { Ailments } from './pages/Ailments'
import { getDb } from '../db/database.js'

// Initialize database
getDb()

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
