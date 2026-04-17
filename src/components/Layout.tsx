import type { PropsWithChildren } from 'hono/jsx'
import { Header } from './Header'
import { Main } from './Main'
import { Footer } from './Footer'

interface LayoutProps extends PropsWithChildren {
  title: string
}

export function Layout({ title, children }: LayoutProps) {
  return (
    <>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>{title}</title>
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css" />
          <style>{`
            :root {
              --primary: #8b5cf6;
              --primary-hover: #7c3aed;
              --background: #fafafa;
            }
            body {
              background-color: var(--background);
            }
            .agent-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 1rem;
            }
            @media (min-width: 640px) {
              .agent-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }
            @media (min-width: 1024px) {
              .agent-grid {
                grid-template-columns: repeat(3, 1fr);
              }
            }
            .badge-mild { background: #d1fae5; color: #065f46; padding: 0.125rem 0.5rem; border-radius: 0.25rem; }
            .badge-moderate { background: #fef3c7; color: #92400e; padding: 0.125rem 0.5rem; border-radius: 0.25rem; }
            .badge-severe { background: #fee2e2; color: #991b1b; padding: 0.125rem 0.5rem; border-radius: 0.25rem; }
          `}</style>
        </head>
        <body>
          <Header />
          <Main>{children}</Main>
          <Footer />
        </body>
      </html>
    </>
  )
}
