import { Hono } from "hono";
import type Database from "better-sqlite3";
import { BookingForm } from "../components/BookingForm";
import { BookingConfirmation } from "../pages/BookingConfirmation";
import type { Agent, Therapy } from "../db/types";

export function appointmentsRouter(db: Database.Database) {
  const router = new Hono();

  // GET booking form
  router.get("/book", (c) => {
    const agentId = c.req.query("agent_id");
    const agents = db.prepare("SELECT * FROM agents ORDER BY name").all() as Agent[];
    const therapies = db.prepare("SELECT * FROM therapies ORDER BY name").all() as Therapy[];

    return c.html(
      <BookingForm
        agents={agents}
        therapies={therapies}
        values={agentId ? { agent_id: agentId } : undefined}
      />
    );
  });

  // POST to create appointment
  router.post("/", async (c) => {
    const body = await c.req.parseBody();
    const agentId = Number(body.agent_id);
    const therapyId = Number(body.therapy_id);
    const scheduledAt = body.scheduled_at as string;

    const errors: Record<string, string> = {};

    // Validation
    if (!agentId || isNaN(agentId)) {
      errors.agent_id = "Please select an agent.";
    }
    if (!therapyId || isNaN(therapyId)) {
      errors.therapy_id = "Please select a therapy.";
    }
    if (!scheduledAt) {
      errors.scheduled_at = "Please select a date and time.";
    } else if (new Date(scheduledAt) <= new Date()) {
      errors.scheduled_at = "Appointment must be scheduled in the future.";
    }

    // Return form with errors if validation failed
    if (Object.keys(errors).length > 0) {
      const agents = db.prepare("SELECT * FROM agents ORDER BY name").all() as Agent[];
      const therapies = db.prepare("SELECT * FROM therapies ORDER BY name").all() as Therapy[];
      return c.html(
        <BookingForm
          agents={agents}
          therapies={therapies}
          errors={errors}
          values={{ agent_id: String(agentId), therapy_id: String(therapyId), scheduled_at: scheduledAt }}
        />
      );
    }

    // Insert appointment
    const result = db
      .prepare(
        "INSERT INTO appointments (agent_id, therapy_id, scheduled_at, status) VALUES (?, ?, ?, 'scheduled')"
      )
      .run(agentId, therapyId, scheduledAt);

    const appointment = db
      .prepare(
        `SELECT a.*, ag.name as agentName, t.name as therapyName
         FROM appointments a
         JOIN agents ag ON a.agent_id = ag.id
         JOIN therapies t ON a.therapy_id = t.id
         WHERE a.id = ?`
      )
      .get(result.lastInsertRowid) as any;

    return c.html(
      <BookingConfirmation
        id={appointment.id}
        agentName={appointment.agentName}
        therapyName={appointment.therapyName}
        scheduledAt={appointment.scheduled_at}
      />
    );
  });

  return router;
}
