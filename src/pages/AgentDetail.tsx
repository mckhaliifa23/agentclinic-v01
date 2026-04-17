import { Layout } from '../components/Layout'
import { getAgentById, getAilmentsByAgentId } from '../db/index.js'
import type { Agent, Ailment } from '../db/types.js'

interface AgentDetailProps {
  id: string
}

export function AgentDetail({ id }: AgentDetailProps) {
  const agentId = parseInt(id, 10)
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

  const getSeverityClass = (severity: Ailment['severity']) => {
    return `badge-${severity}`
  }

  return (
    <Layout title={`${agent.name} - AgentClinic`}>
      <div class="grid">
        <div>
          <article>
            <header>
              <h1>{agent.name}</h1>
              <small>{agent.model}</small>
            </header>
            <p>{agent.description || 'No description provided.'}</p>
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
                    {ailment.severity}
                  </mark>{' '}
                  <strong>{ailment.name}</strong>
                  {ailment.description && <p>{ailment.description}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Layout>
  )
}
