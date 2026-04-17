import { Layout } from '../components/Layout'
import { getAilmentsWithAgentCounts } from '../db/index.js'
import { getSeverityClass } from '../utils/format.js'
import { sanitizeText } from '../utils/sanitize.js'

export function Ailments() {
  const ailments = getAilmentsWithAgentCounts()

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
                  {sanitizeText(ailment.severity)}
                </mark>
              </td>
              <td>
                <strong>{sanitizeText(ailment.name)}</strong>
                {ailment.description && <small>{sanitizeText(ailment.description)}</small>}
              </td>
              <td>{ailment.agent_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  )
}
