import { describe, it, expect } from "vitest";
import { createDb } from "../src/db/index";
import { migrate } from "../src/db/migrate";
import { seed } from "../src/db/seed";

function freshDb() {
  const db = createDb(":memory:");
  migrate(db);
  return db;
}

describe("migrate", () => {
  it("runs without error on a fresh database", () => {
    expect(() => freshDb()).not.toThrow();
  });

  it("is idempotent — running twice does not error", () => {
    const db = freshDb();
    expect(() => migrate(db)).not.toThrow();
  });

  it("creates the agents table", () => {
    const db = freshDb();
    const row = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='agents'"
      )
      .get();
    expect(row).toBeDefined();
  });

  it("creates the ailments table", () => {
    const db = freshDb();
    const row = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='ailments'"
      )
      .get();
    expect(row).toBeDefined();
  });

  it("creates the agent_ailments join table", () => {
    const db = freshDb();
    const row = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='agent_ailments'"
      )
      .get();
    expect(row).toBeDefined();
  });

  it("creates the therapies table", () => {
    const db = freshDb();
    const row = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='therapies'"
      )
      .get();
    expect(row).toBeDefined();
  });

  it("creates the ailment_therapies join table", () => {
    const db = freshDb();
    const row = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='ailment_therapies'"
      )
      .get();
    expect(row).toBeDefined();
  });

  it("creates the appointments table", () => {
    const db = freshDb();
    const row = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='appointments'"
      )
      .get();
    expect(row).toBeDefined();
  });
});

describe("seed", () => {
  it("inserts at least 5 agents", () => {
    const db = freshDb();
    seed(db);
    const { count } = db
      .prepare("SELECT COUNT(*) as count FROM agents")
      .get() as { count: number };
    expect(count).toBeGreaterThanOrEqual(5);
  });

  it("inserts at least 5 ailments", () => {
    const db = freshDb();
    seed(db);
    const { count } = db
      .prepare("SELECT COUNT(*) as count FROM ailments")
      .get() as { count: number };
    expect(count).toBeGreaterThanOrEqual(5);
  });

  it("creates at least one agent-ailment link", () => {
    const db = freshDb();
    seed(db);
    const { count } = db
      .prepare("SELECT COUNT(*) as count FROM agent_ailments")
      .get() as { count: number };
    expect(count).toBeGreaterThan(0);
  });

  it("is idempotent — seeding twice does not duplicate rows", () => {
    const db = freshDb();
    seed(db);
    const first = (
      db.prepare("SELECT COUNT(*) as count FROM agents").get() as {
        count: number;
      }
    ).count;
    seed(db);
    const second = (
      db.prepare("SELECT COUNT(*) as count FROM agents").get() as {
        count: number;
      }
    ).count;
    expect(second).toBe(first);
  });

  it("inserts therapies", () => {
    const db = freshDb();
    seed(db);
    const { count } = db
      .prepare("SELECT COUNT(*) as count FROM therapies")
      .get() as { count: number };
    expect(count).toBeGreaterThan(0);
  });

  it("creates ailment-therapy links", () => {
    const db = freshDb();
    seed(db);
    const { count } = db
      .prepare("SELECT COUNT(*) as count FROM ailment_therapies")
      .get() as { count: number };
    expect(count).toBeGreaterThan(0);
  });
});

describe("database queries", () => {
  it("returns agent with ailments", () => {
    const db = freshDb();
    seed(db);
    const agent = db.prepare("SELECT * FROM agents WHERE id = ?").get(1) as any;
    expect(agent).toBeDefined();

    const ailments = db
      .prepare(
        `SELECT al.* FROM ailments al
         JOIN agent_ailments aa ON al.id = aa.ailment_id
         WHERE aa.agent_id = ?`
      )
      .all(1);
    expect(Array.isArray(ailments)).toBe(true);
  });

  it("returns therapies for an ailment", () => {
    const db = freshDb();
    seed(db);
    const therapies = db
      .prepare(
        `SELECT t.* FROM therapies t
         JOIN ailment_therapies at ON t.id = at.therapy_id
         WHERE at.ailment_id = ?`
      )
      .all(1);
    expect(Array.isArray(therapies)).toBe(true);
  });

  it("creates and retrieves appointments", () => {
    const db = freshDb();
    seed(db);
    const result = db
      .prepare(
        "INSERT INTO appointments (agent_id, therapy_id, scheduled_at, status) VALUES (?, ?, ?, 'scheduled')"
      )
      .run(1, 1, "2026-12-31T10:00:00");
    expect(result.changes).toBe(1);

    const appointment = db
      .prepare("SELECT * FROM appointments WHERE id = ?")
      .get(result.lastInsertRowid);
    expect(appointment).toBeDefined();
  });
});
