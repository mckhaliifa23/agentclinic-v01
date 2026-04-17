export interface Agent {
  id: number
  name: string
  model: string
  description: string | null
  created_at: string
}

export interface Ailment {
  id: number
  name: string
  description: string | null
  severity: 'mild' | 'moderate' | 'severe'
  created_at: string
}

export interface AgentAilment {
  agent_id: number
  ailment_id: number
}

export interface IdOnly {
  id: number
}
