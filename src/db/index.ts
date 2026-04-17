import type { Agent, Ailment, AgentAilment } from './types.ts'
import { getDb } from '../../db/database.js'

const db = getDb()

export function getAllAgents(): Agent[] {
  return db.prepare('SELECT * FROM agents ORDER BY name').all() as Agent[]
}

export function getAgentById(id: number): Agent | null {
  return (db.prepare('SELECT * FROM agents WHERE id = ?').get(id) as Agent | undefined) ?? null
}

export function getAllAilments(): Ailment[] {
  return db.prepare('SELECT * FROM ailments ORDER BY severity, name').all() as Ailment[]
}

export function getAilmentById(id: number): Ailment | null {
  return (db.prepare('SELECT * FROM ailments WHERE id = ?').get(id) as Ailment | undefined) ?? null
}

export function getAilmentsByAgentId(agentId: number): Ailment[] {
  return db.prepare(`
    SELECT a.* FROM ailments a
    JOIN agent_ailments aa ON a.id = aa.ailment_id
    WHERE aa.agent_id = ?
    ORDER BY a.severity, a.name
  `).all(agentId) as Ailment[]
}

export function getAgentsByAilmentId(ailmentId: number): Agent[] {
  return db.prepare(`
    SELECT a.* FROM agents a
    JOIN agent_ailments aa ON a.id = aa.agent_id
    WHERE aa.ailment_id = ?
    ORDER BY a.name
  `).all(ailmentId) as Agent[]
}

export function getAgentCountForAilment(ailmentId: number): number {
  const result = db.prepare(`
    SELECT COUNT(*) as count FROM agent_ailments
    WHERE ailment_id = ?
  `).get(ailmentId) as { count: number }
  return result.count
}

export function getAilmentsWithAgentCounts(): (Ailment & { agent_count: number })[] {
  return db.prepare(`
    SELECT a.*,
      (SELECT COUNT(*) FROM agent_ailments aa WHERE aa.ailment_id = a.id) as agent_count
    FROM ailments a
    ORDER BY a.severity, a.name
  `).all() as (Ailment & { agent_count: number })[]
}
