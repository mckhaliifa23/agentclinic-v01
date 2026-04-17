import { readFileSync, readdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { getDb } from './database.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const migrationsDir = join(__dirname, 'migrations')

interface Migration {
  name: string
  sql: string
}

function getMigrations(): Migration[] {
  const files = readdirSync(migrationsDir)
    .filter(f => f.endsWith('.sql'))
    .sort()

  return files.map(file => ({
    name: file,
    sql: readFileSync(join(migrationsDir, file), 'utf-8')
  }))
}

function getAppliedMigrations(): Set<string> {
  const db = getDb()
  const result = db.prepare('SELECT name FROM _migrations').all() as { name: string }[]
  return new Set(result.map(r => r.name))
}

export function runMigrations(): void {
  const db = getDb()

  // Ensure _migrations table exists first
  const migrationsTableExists = db.prepare(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='_migrations'"
  ).get() as { name: string } | undefined

  if (!migrationsTableExists) {
    const createMigrationsTable = readFileSync(
      join(migrationsDir, '002_migrations_table.sql'),
      'utf-8'
    )
    db.exec(createMigrationsTable)
  }

  const applied = getAppliedMigrations()
  const migrations = getMigrations()

  for (const migration of migrations) {
    if (!applied.has(migration.name)) {
      console.log(`Running migration: ${migration.name}`)
      db.exec(migration.sql)
      db.prepare('INSERT INTO _migrations (name) VALUES (?)').run(migration.name)
      console.log(`  ✓ Applied ${migration.name}`)
    } else {
      console.log(`  - Skipped ${migration.name} (already applied)`)
    }
  }

  const count = migrations.length
  console.log(`\nMigration complete: ${count} migration(s) up to date`)
}

// Run migrations when executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runMigrations()
}
