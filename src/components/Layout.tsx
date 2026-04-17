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
          <link rel="stylesheet" href="/static/style.css" />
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
