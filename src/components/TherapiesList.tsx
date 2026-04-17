import { FC } from "hono/jsx";
import { Layout } from "./Layout";
import type { Therapy, Ailment } from "../db/types";

type TherapiesListProps = {
  therapies: Array<Therapy & { ailments: Ailment[] }>;
};

export const TherapiesList: FC<TherapiesListProps> = ({ therapies }) => (
  <Layout>
    <h1>Therapies</h1>
    <p>Evidence-based treatments for AI agent wellness.</p>
    {therapies.map((t) => (
      <article key={t.id} id={`therapy-${t.id}`} style={{ marginBottom: "2rem" }}>
        <h2>{t.name}</h2>
        <p>{t.description}</p>
        {t.ailments.length > 0 && (
          <>
            <h3>Treats</h3>
            <ul>
              {t.ailments.map((a) => (
                <li key={a.id}>
                  <a href={`/ailments#ailment-${a.id}`}>{a.name}</a>
                </li>
              ))}
            </ul>
          </>
        )}
      </article>
    ))}
  </Layout>
);
