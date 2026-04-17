import { Hono } from "hono";
import type Database from "better-sqlite3";
import { Dashboard } from "../pages/Dashboard";

export function dashboardRouter(db: Database.Database) {
  const router = new Hono();

  router.get("/", (c) => {
    const agentCount = db.prepare("SELECT COUNT(*) as count FROM agents").get() as { count: number };
    const ailmentCount = db.prepare("SELECT COUNT(*) as count FROM ailments").get() as { count: number };
    const therapyCount = db.prepare("SELECT COUNT(*) as count FROM therapies").get() as { count: number };
    const upcomingAppointments = db.prepare(
      `SELECT COUNT(*) as count FROM appointments WHERE scheduled_at > datetime('now') AND status = 'scheduled'`
    ).get() as { count: number };

    const recentAppointments = db
      .prepare(
        `SELECT a.*, ag.name as agent_name, t.name as therapy_name
         FROM appointments a
         JOIN agents ag ON a.agent_id = ag.id
         JOIN therapies t ON a.therapy_id = t.id
         ORDER BY a.scheduled_at DESC
         LIMIT 10`
      )
      .all();

    const allAgents = db.prepare("SELECT * FROM agents ORDER BY name").all();

    return c.html(
      <Dashboard
        agentCount={agentCount.count}
        ailmentCount={ailmentCount.count}
        therapyCount={therapyCount.count}
        upcomingAppointments={upcomingAppointments.count}
        recentAppointments={recentAppointments as any}
        allAgents={allAgents as any}
      />
    );
  });

  return router;
}
