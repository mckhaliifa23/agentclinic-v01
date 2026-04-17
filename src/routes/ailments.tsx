import { Hono } from "hono";
import type Database from "better-sqlite3";
import { AilmentsList } from "../components/AilmentsList";
import type { Ailment, Therapy } from "../db/types";

export function ailmentsRouter(db: Database.Database) {
  const router = new Hono();

  router.get("/", (c) => {
    const ailments = db
      .prepare(
        `SELECT a.*,
                JSON_GROUP_ARRAY(
                  JSON_OBJECT(
                    'id', t.id,
                    'name', t.name
                  )
                ) as therapies_json
         FROM ailments a
         LEFT JOIN ailment_therapies at ON a.id = at.ailment_id
         LEFT JOIN therapies t ON at.therapy_id = t.id
         GROUP BY a.id
         ORDER BY a.name`
      )
      .all() as Array<{ therapies_json: string } & Omit<Ailment, "therapies">>;

    const ailmentsWithTherapies = ailments.map((a) => ({
      ...a,
      therapies: JSON.parse(a.therapies_json || "[]").filter((t: Therapy) => t.id !== null),
    }));

    return c.html(<AilmentsList ailments={ailmentsWithTherapies} />);
  });

  return router;
}
