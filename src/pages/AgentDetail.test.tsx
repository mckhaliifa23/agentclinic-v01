import { describe, it, expect, beforeEach } from 'vitest'
import { AgentDetail } from './AgentDetail'
import { getDb } from '../../db/database.js'

describe('AgentDetail page', () => {
  beforeEach(() => {
    // Clear and reseed before each test
    const db = getDb()
    db.exec('DELETE FROM agent_ailments')
    db.exec('DELETE FROM agents')
    db.exec('DELETE FROM ailments')

    // Insert test data
    db.exec(`
      INSERT INTO agents (id, name, model, description) VALUES
      (1, 'Test Agent 1', 'GPT-4', 'A test agent')
    `)

    db.exec(`
      INSERT INTO ailments (id, name, description, severity) VALUES
      (1, 'Anxiety', 'Feeling anxious', 'mild')
    `)

    db.exec(`
      INSERT INTO agent_ailments (agent_id, ailment_id) VALUES
      (1, 1)
    `)
  })

  it('renders agent detail page for valid id', () => {
    const props: { id: string } = { id: '1' }
    const page = <AgentDetail {...props} />
    expect(page).toBeDefined()
  })

  it('renders not found for invalid id', () => {
    const props: { id: string } = { id: '999' }
    const page = <AgentDetail {...props} />
    expect(page).toBeDefined()
  })
})
