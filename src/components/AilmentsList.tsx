import { FC } from "hono/jsx";
import { Layout } from "./Layout";
import type { Ailment, Therapy } from "../db/types";

type AilmentsListProps = {
  ailments: Array<Ailment & { therapies: Therapy[] }>;
};

export const AilmentsList: FC<AilmentsListProps> = ({ ailments }) => (
  <Layout>
    <h1>Ailments</h1>
    <p>Common conditions affecting AI agents today.</p>
    {ailments.map((a) => (
      <article key={a.id} id={`ailment-${a.id}`} style={{ marginBottom: "2rem" }}>
        <h2>{a.name}</h2>
        <p>{a.description}</p>
        {a.therapies.length > 0 && (
          <>
            <h3>Recommended Therapies</h3>
            <ul>
              {a.therapies.map((t) => (
                <li key={t.id}>
                  <a href={`/therapies#therapy-${t.id}`}>{t.name}</a>
                </li>
              ))}
            </ul>
          </>
        )}
      </article>
    ))}
  </Layout>
);
