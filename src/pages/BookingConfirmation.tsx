import { FC } from "hono/jsx";
import { Layout } from "../components/Layout";

type BookingConfirmationProps = {
  id: number;
  agentName: string;
  therapyName: string;
  scheduledAt: string;
};

export const BookingConfirmation: FC<BookingConfirmationProps> = ({
  id,
  agentName,
  therapyName,
  scheduledAt,
}) => (
  <Layout>
    <h1>Appointment Confirmed!</h1>
    <p>The appointment has been successfully scheduled.</p>

    <div style={{ padding: "1rem", border: "1px solid var(--pico-muted-color)", borderRadius: "4px", marginBottom: "1rem" }}>
      <p><strong>Appointment ID:</strong> #{id}</p>
      <p><strong>Agent:</strong> {agentName}</p>
      <p><strong>Therapy:</strong> {therapyName}</p>
      <p><strong>Scheduled:</strong> {new Date(scheduledAt).toLocaleString()}</p>
    </div>

    <div style={{ display: "flex", gap: "1rem" }}>
      <a role="button" href="/dashboard">View Dashboard</a>
      <a role="button" href="/agents">Back to Agents</a>
    </div>
  </Layout>
);
