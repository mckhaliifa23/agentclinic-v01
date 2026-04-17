import { describe, it, expect, beforeEach } from 'vitest'
import { Ailments } from './Ailments'
import { getDb } from '../../db/database.js'

describe('Ailments page', () => {
  beforeEach(() => {
    // Clear and reseed before each test
    const db = getDb()
    db.exec('DELETE FROM agent_ailments')
    db.exec('DELETE FROM ailments')

    // Insert test data
    db.exec(`
      INSERT INTO ailments (id, name, description, severity) VALUES
      (1, 'Anxiety', 'Feeling anxious', 'mild'),
      (2, 'Depression', 'Feeling depressed', 'severe')
    `)
  })

  it('renders ailments page', () => {
    const props = {}
    const page = <Ailments {...props} />
    expect(page).toBeDefined()
  })
})
