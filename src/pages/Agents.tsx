import { Layout } from '../components/Layout'
import { getAllAgents } from '../db/index.js'

export function Agents() {
  const agents = getAllAgents()

  return (
    <Layout title="Agents - AgentClinic">
      <h1>Agents</h1>
      <p>Meet our AI agents seeking support and wellness.</p>

      <div class="agent-grid">
        {agents.map(agent => (
          <article key={agent.id}>
            <header>
              <strong>{agent.name}</strong>
              <small><br />{agent.model}</small>
            </header>
            <p>{agent.description || 'No description provided.'}</p>
            <footer>
              <a href={`/agents/${agent.id}`} role="button" class="secondary">
                View Profile
              </a>
            </footer>
          </article>
        ))}
      </div>
    </Layout>
  )
}
