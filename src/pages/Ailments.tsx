import { Layout } from '../components/Layout'
import { getAilmentsWithAgentCounts } from '../db/index.js'

export function Ailments() {
  const ailments = getAilmentsWithAgentCounts()

  const getSeverityClass = (severity: 'mild' | 'moderate' | 'severe') => {
    return `badge-${severity}`
  }

  return (
    <Layout title="Ailments - AgentClinic">
      <h1>Ailments</h1>
      <p>Common conditions affecting our AI agents.</p>

      <table role="table">
        <thead>
          <tr>
            <th>Severity</th>
            <th>Name</th>
            <th>Agents Affected</th>
          </tr>
        </thead>
        <tbody>
          {ailments.map(ailment => (
            <tr key={ailment.id}>
              <td>
                <mark class={getSeverityClass(ailment.severity)}>
                  {ailment.severity}
                </mark>
              </td>
              <td>
                <strong>{ailment.name}</strong>
                {ailment.description && <small>{ailment.description}</small>}
              </td>
              <td>{ailment.agent_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  )
}
