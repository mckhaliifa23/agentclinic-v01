import { FC } from "hono/jsx";
import { Layout } from "./Layout";
import type { Agent, Therapy } from "../db/types";

type BookingFormProps = {
  agents: Agent[];
  therapies: Therapy[];
  errors?: Record<string, string>;
  values?: { agent_id?: string; therapy_id?: string; scheduled_at?: string };
};

export const BookingForm: FC<BookingFormProps> = ({ agents, therapies, errors, values }) => (
  <Layout>
    <h1>Book an Appointment</h1>
    <p>Schedule a therapy session for an agent in need.</p>

    {errors && Object.keys(errors).length > 0 && (
      <div role="alert" style={{ padding: "1rem", backgroundColor: "var(--pico-del-background)", color: "var(--pico-del-color)", marginBottom: "1rem" }}>
        <strong>Please correct the following errors:</strong>
        <ul>
          {Object.entries(errors).map(([field, message]) => (
            <li key={field}>{message}</li>
          ))}
        </ul>
      </div>
    )}

    <form method="post" action="/appointments">
      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="agent_id">Agent *</label>
        <select
          id="agent_id"
          name="agent_id"
          required
          defaultValue={values?.agent_id}
        >
          <option value="">Select an agent...</option>
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name} ({agent.model_type})
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="therapy_id">Therapy *</label>
        <select
          id="therapy_id"
          name="therapy_id"
          required
          defaultValue={values?.therapy_id}
        >
          <option value="">Select a therapy...</option>
          {therapies.map((therapy) => (
            <option key={therapy.id} value={therapy.id}>
              {therapy.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="scheduled_at">Date & Time *</label>
        <input
          type="datetime-local"
          id="scheduled_at"
          name="scheduled_at"
          required
          defaultValue={values?.scheduled_at}
          min={new Date().toISOString().slice(0, 16)}
        />
        <small>Appointments must be scheduled in the future.</small>
      </div>

      <button type="submit">Book Appointment</button>
      <a role="button" href="/agents">Cancel</a>
    </form>
  </Layout>
);
