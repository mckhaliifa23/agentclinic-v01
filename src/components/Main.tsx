import {FC, PropsWithChildren} from "hono/jsx";

export const Main: FC<PropsWithChildren> = ({children}) => (
    <main style={{ padding: '0 1rem' }}>{children}</main>
);