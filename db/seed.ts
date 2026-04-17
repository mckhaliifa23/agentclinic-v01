import { readFileSync, readdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { getDb } from './database.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const seedsDir = join(__dirname, 'seeds')

interface Seed {
  name: string
  sql: string
}

function getSeeds(): Seed[] {
  const files = readdirSync(seedsDir)
    .filter(f => f.endsWith('.sql'))
    .sort()

  return files.map(file => ({
    name: file,
    sql: readFileSync(join(seedsDir, file), 'utf-8')
  }))
}

export function runSeeds(): void {
  const db = getDb()
  const seeds = getSeeds()

  // Check if we already have data
  const agentCount = db.prepare('SELECT COUNT(*) as count FROM agents').get() as { count: number }

  if (agentCount.count > 0) {
    console.log('Database already contains data. Clearing and reseeding...')
    // Clear existing data
    db.exec('DELETE FROM agent_ailments')
    db.exec('DELETE FROM agents')
    db.exec('DELETE FROM ailments')
  }

  for (const seed of seeds) {
    console.log(`Running seed: ${seed.name}`)
    db.exec(seed.sql)
    console.log(`  ✓ Applied ${seed.name}`)
  }

  // Verify counts
  const agentCount2 = db.prepare('SELECT COUNT(*) as count FROM agents').get() as { count: number }
  const ailmentCount = db.prepare('SELECT COUNT(*) as count FROM ailments').get() as { count: number }
  const relationCount = db.prepare('SELECT COUNT(*) as count FROM agent_ailments').get() as { count: number }

  console.log(`\nSeed complete:`)
  console.log(`  - ${agentCount2.count} agents`)
  console.log(`  - ${ailmentCount.count} ailments`)
  console.log(`  - ${relationCount.count} agent-ailment relationships`)
}

// Run seeds when executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runSeeds()
}
