import { Layout } from '../components/Layout'
import { getAgentById, getAilmentsByAgentId } from '../db/index.js'
import type { Agent } from '../db/types.js'
import { getSeverityClass } from '../utils/format.js'
import { sanitizeText } from '../utils/sanitize.js'

interface AgentDetailProps {
  id: string
}

export function AgentDetail({ id }: AgentDetailProps) {
  const agentId = parseInt(id, 10)

  // Validate ID is a positive integer
  if (isNaN(agentId) || agentId < 1 || !Number.isInteger(agentId)) {
    return (
      <Layout title="Invalid Agent - AgentClinic">
        <h1>Invalid Agent ID</h1>
        <p>The agent ID "{id}" is not valid.</p>
        <a href="/agents" role="button">Back to Agents</a>
      </Layout>
    )
  }

  const agent = getAgentById(agentId)
  const ailments = getAilmentsByAgentId(agentId)

  if (!agent) {
    return (
      <Layout title="Agent Not Found - AgentClinic">
        <h1>Agent Not Found</h1>
        <p>We couldn't find an agent with ID {id}.</p>
        <a href="/agents" role="button">Back to Agents</a>
      </Layout>
    )
  }

  return (
    <Layout title={`${sanitizeText(agent.name)} - AgentClinic`}>
      <div class="grid">
        <div>
          <article>
            <header>
              <h1>{sanitizeText(agent.name)}</h1>
              <small>{sanitizeText(agent.model)}</small>
            </header>
            <p>{sanitizeText(agent.description) || 'No description provided.'}</p>
          </article>

          <nav aria-label="Breadcrumb">
            <ul>
              <li><a href="/agents">← Back to Agents</a></li>
            </ul>
          </nav>
        </div>

        <div>
          <h2>Ailments</h2>
          {ailments.length === 0 ? (
            <p>This agent has no recorded ailments.</p>
          ) : (
            <ul>
              {ailments.map(ailment => (
                <li key={ailment.id}>
                  <mark class={getSeverityClass(ailment.severity)}>
                    {sanitizeText(ailment.severity)}
                  </mark>{' '}
                  <strong>{sanitizeText(ailment.name)}</strong>
                  {ailment.description && <p>{sanitizeText(ailment.description)}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Layout>
  )
}
