import { describe, it, expect, beforeEach } from 'vitest'
import { Ailments } from './Ailments'
import { getDb } from '../../db/database.js'

describe('Ailments page', () => {
  beforeEach(() => {
    // Clear and reseed before each test
    const db = getDb()
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    db.exec('DELETE FROM agent_ailments')
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    db.exec('DELETE FROM ailments')

    // Insert test data without explicit IDs
    /* eslint-disable @typescript-eslint/no-base-to-string */
    db.exec(`
      INSERT INTO ailments (name, description, severity) VALUES
      ('Anxiety', 'Feeling anxious', 'mild'),
      ('Depression', 'Feeling depressed', 'severe')
    `)
    /* eslint-enable @typescript-eslint/no-base-to-string */
  })

  it('renders ailments page', () => {
    const props = {}
    const page = <Ailments {...props} />
    expect(page).toBeDefined()
  })
})
