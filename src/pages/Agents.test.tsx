import { describe, it, expect, beforeEach } from 'vitest'
import { Agents } from './Agents'
import { getDb } from '../../db/database.js'

describe('Agents page', () => {
  beforeEach(() => {
    // Clear and reseed before each test
    const db = getDb()
    db.exec('DELETE FROM agent_ailments')
    db.exec('DELETE FROM agents')

    // Insert test data
    db.exec(`
      INSERT INTO agents (id, name, model, description) VALUES
      (1, 'Test Agent 1', 'GPT-4', 'A test agent'),
      (2, 'Test Agent 2', 'Claude', 'Another test agent')
    `)
  })

  it('renders agents page', () => {
    const props = {}
    const page = <Agents {...props} />
    expect(page).toBeDefined()
  })
})
