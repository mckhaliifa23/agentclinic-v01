import { Hono } from "hono";
import type Database from "better-sqlite3";
import { TherapiesList } from "../components/TherapiesList";
import type { Therapy, Ailment } from "../db/types";

export function therapiesRouter(db: Database.Database) {
  const router = new Hono();

  router.get("/", (c) => {
    const therapies = db
      .prepare(
        `SELECT t.*,
                JSON_GROUP_ARRAY(
                  JSON_OBJECT(
                    'id', a.id,
                    'name', a.name
                  )
                ) as ailments_json
         FROM therapies t
         LEFT JOIN ailment_therapies at ON t.id = at.therapy_id
         LEFT JOIN ailments a ON at.ailment_id = a.id
         GROUP BY t.id
         ORDER BY t.name`
      )
      .all() as Array<{ ailments_json: string } & Omit<Therapy, "ailments">>;

    const therapiesWithAilments = therapies.map((t) => ({
      ...t,
      ailments: JSON.parse(t.ailments_json || "[]").filter((a: Ailment) => a.id !== null),
    }));

    return c.html(<TherapiesList therapies={therapiesWithAilments} />);
  });

  return router;
}
