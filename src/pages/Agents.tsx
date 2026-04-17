import { Layout } from '../components/Layout'
import { getAllAgents } from '../db/index.js'
import { sanitizeText } from '../utils/sanitize.js'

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
              <strong>{sanitizeText(agent.name)}</strong>
              <small><br />{sanitizeText(agent.model)}</small>
            </header>
            <p>{sanitizeText(agent.description) || 'No description provided.'}</p>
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
