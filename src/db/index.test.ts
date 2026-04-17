import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { getDb } from '../../db/database.js'
import {
  getAllAgents,
  getAgentById,
  getAllAilments,
  getAilmentById,
  getAilmentsByAgentId,
  getAgentsByAilmentId,
  getAgentCountForAilment,
  getAilmentsWithAgentCounts
} from './index.js'
import type { IdOnly } from './types.js'

describe('Database queries', () => {
  beforeEach(() => {
    // Clear and reseed before each test
    const db = getDb()
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    db.exec('DELETE FROM agent_ailments')
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    db.exec('DELETE FROM agents')
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    db.exec('DELETE FROM ailments')

    // Insert test data without explicit IDs to avoid collisions
    /* eslint-disable @typescript-eslint/no-base-to-string */
    db.exec(`
      INSERT INTO agents (name, model, description) VALUES
      ('Test Agent 1', 'GPT-4', 'A test agent'),
      ('Test Agent 2', 'Claude', 'Another test agent')
    `)

    db.exec(`
      INSERT INTO ailments (name, description, severity) VALUES
      ('Anxiety', 'Feeling anxious', 'mild'),
      ('Depression', 'Feeling depressed', 'severe'),
      ('Stress', 'Feeling stressed', 'moderate')
    `)
    /* eslint-enable @typescript-eslint/no-base-to-string */

    // Get the actual IDs assigned
    const anxiety = db.prepare('SELECT id FROM ailments WHERE name = ?').get('Anxiety') as IdOnly
    const depression = db.prepare('SELECT id FROM ailments WHERE name = ?').get('Depression') as IdOnly
    const agent1 = db.prepare('SELECT id FROM agents WHERE name = ?').get('Test Agent 1') as IdOnly
    const agent2 = db.prepare('SELECT id FROM agents WHERE name = ?').get('Test Agent 2') as IdOnly

    // Create relationships using the actual IDs
    db.prepare('INSERT INTO agent_ailments (agent_id, ailment_id) VALUES (?, ?)').run(agent1.id, anxiety.id)
    db.prepare('INSERT INTO agent_ailments (agent_id, ailment_id) VALUES (?, ?)').run(agent1.id, depression.id)
    db.prepare('INSERT INTO agent_ailments (agent_id, ailment_id) VALUES (?, ?)').run(agent2.id, anxiety.id)
  })

  afterEach(() => {
    // Clean up
    const db = getDb()
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    db.exec('DELETE FROM agent_ailments')
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    db.exec('DELETE FROM agents')
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    db.exec('DELETE FROM ailments')
  })

  describe('getAllAgents', () => {
    it('returns all agents ordered by name', () => {
      const agents = getAllAgents()
      expect(agents).toHaveLength(2)
      expect(agents[0].name).toBe('Test Agent 1')
      expect(agents[1].name).toBe('Test Agent 2')
    })

    it('returns empty array when no agents exist', () => {
      const db = getDb()
      // eslint-disable-next-line @typescript-eslint/no-base-to-string
      db.exec('DELETE FROM agents')
      const agents = getAllAgents()
      expect(agents).toHaveLength(0)
    })
  })

  describe('getAgentById', () => {
    it('returns agent by id', () => {
      const agents = getAllAgents()
      const agent = getAgentById(agents[0].id)
      expect(agent).toBeDefined()
      expect(agent?.name).toBe('Test Agent 1')
    })

    it('returns null for non-existent id', () => {
      const agent = getAgentById(999)
      expect(agent).toBeNull()
    })
  })

  describe('getAllAilments', () => {
    it('returns all ailments ordered by severity then name', () => {
      const ailments = getAllAilments()
      expect(ailments).toHaveLength(3)
      expect(ailments[0].name).toBe('Anxiety') // mild
      expect(ailments[1].name).toBe('Stress') // moderate
      expect(ailments[2].name).toBe('Depression') // severe
    })

    it('returns empty array when no ailments exist', () => {
      const db = getDb()
      // eslint-disable-next-line @typescript-eslint/no-base-to-string
      db.exec('DELETE FROM ailments')
      const ailments = getAllAilments()
      expect(ailments).toHaveLength(0)
    })
  })

  describe('getAilmentById', () => {
    it('returns ailment by id', () => {
      const ailments = getAllAilments()
      const ailment = getAilmentById(ailments[0].id)
      expect(ailment).toBeDefined()
      expect(ailment?.name).toBe('Anxiety')
    })

    it('returns null for non-existent id', () => {
      const ailment = getAilmentById(999)
      expect(ailment).toBeNull()
    })
  })

  describe('getAilmentsByAgentId', () => {
    it('returns all ailments for an agent', () => {
      const agents = getAllAgents()
      const ailments = getAilmentsByAgentId(agents[0].id)
      expect(ailments).toHaveLength(2)
      expect(ailments.map(a => a.name)).toContain('Anxiety')
      expect(ailments.map(a => a.name)).toContain('Depression')
    })

    it('returns empty array for agent with no ailments', () => {
      const agents = getAllAgents()
      const ailments = getAilmentsByAgentId(agents[1].id)
      expect(ailments).toHaveLength(1) // Only Anxiety
    })

    it('returns empty array for non-existent agent', () => {
      const ailments = getAilmentsByAgentId(999)
      expect(ailments).toHaveLength(0)
    })
  })

  describe('getAgentsByAilmentId', () => {
    it('returns all agents with an ailment', () => {
      const ailments = getAllAilments()
      const anxiety = ailments.find(a => a.name === 'Anxiety')!
      const agents = getAgentsByAilmentId(anxiety.id)
      expect(agents).toHaveLength(2)
      expect(agents.map(a => a.name)).toContain('Test Agent 1')
      expect(agents.map(a => a.name)).toContain('Test Agent 2')
    })

    it('returns empty array for ailment with no agents', () => {
      const ailments = getAllAilments()
      const stress = ailments.find(a => a.name === 'Stress')!
      const agents = getAgentsByAilmentId(stress.id)
      expect(agents).toHaveLength(0)
    })
  })

  describe('getAgentCountForAilment', () => {
    it('returns count of agents with an ailment', () => {
      const ailments = getAllAilments()
      const anxiety = ailments.find(a => a.name === 'Anxiety')!
      const count = getAgentCountForAilment(anxiety.id)
      expect(count).toBe(2)
    })

    it('returns 0 for ailment with no agents', () => {
      const ailments = getAllAilments()
      const stress = ailments.find(a => a.name === 'Stress')!
      const count = getAgentCountForAilment(stress.id)
      expect(count).toBe(0)
    })
  })

  describe('getAilmentsWithAgentCounts', () => {
    it('returns ailments with agent counts', () => {
      const ailments = getAilmentsWithAgentCounts()
      expect(ailments).toHaveLength(3)
      const anxiety = ailments.find(a => a.name === 'Anxiety')
      const depression = ailments.find(a => a.name === 'Depression')
      const stress = ailments.find(a => a.name === 'Stress')
      expect(anxiety?.agent_count).toBe(2)
      expect(depression?.agent_count).toBe(1)
      expect(stress?.agent_count).toBe(0)
    })
  })
})
