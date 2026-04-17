import { FC } from "hono/jsx";
import { Layout } from "../components/Layout";
import type { Agent, Appointment } from "../db/types";

type DashboardProps = {
  agentCount: number;
  ailmentCount: number;
  therapyCount: number;
  upcomingAppointments: number;
  recentAppointments: Array<Appointment & { agent_name: string; therapy_name: string }>;
  allAgents: Agent[];
};

export const Dashboard: FC<DashboardProps> = ({
  agentCount,
  ailmentCount,
  therapyCount,
  upcomingAppointments,
  recentAppointments,
  allAgents,
}) => (
  <Layout>
    <h1>Staff Dashboard</h1>

    <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
      <div style={{ padding: "1rem", border: "1px solid var(--pico-muted-color)", borderRadius: "4px" }}>
        <h2>Total Agents</h2>
        <p style={{ fontSize: "2rem", margin: 0 }}>{agentCount}</p>
      </div>
      <div style={{ padding: "1rem", border: "1px solid var(--pico-muted-color)", borderRadius: "4px" }}>
        <h2>Ailments</h2>
        <p style={{ fontSize: "2rem", margin: 0 }}>{ailmentCount}</p>
      </div>
      <div style={{ padding: "1rem", border: "1px solid var(--pico-muted-color)", borderRadius: "4px" }}>
        <h2>Therapies</h2>
        <p style={{ fontSize: "2rem", margin: 0 }}>{therapyCount}</p>
      </div>
      <div style={{ padding: "1rem", border: "1px solid var(--pico-muted-color)", borderRadius: "4px" }}>
        <h2>Upcoming Appointments</h2>
        <p style={{ fontSize: "2rem", margin: 0 }}>{upcomingAppointments}</p>
      </div>
    </section>

    <h2>Recent Appointments</h2>
    {recentAppointments.length > 0 ? (
      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th scope="col">Agent</th>
              <th scope="col">Therapy</th>
              <th scope="col">Scheduled</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentAppointments.map((appt) => (
              <tr key={appt.id}>
                <td>{appt.agent_name}</td>
                <td>{appt.therapy_name}</td>
                <td>{new Date(appt.scheduled_at).toLocaleString()}</td>
                <td>{appt.status.replace("_", " ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ) : (
      <p>No appointments scheduled yet.</p>
    )}

    <h2>All Agents</h2>
    <div style={{ overflowX: "auto" }}>
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Model</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {allAgents.map((agent) => (
            <tr key={agent.id}>
              <td><a href={`/agents/${agent.id}`}>{agent.name}</a></td>
              <td>{agent.model_type}</td>
              <td>{agent.status.replace("_", " ")}</td>
              <td><a href={`/appointments/book?agent_id=${agent.id}`}>Book</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Layout>
);
