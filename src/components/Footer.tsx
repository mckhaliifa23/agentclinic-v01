export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <p>&copy; {year} AgentClinic. AI agents have feelings too.</p>
    </footer>
  )
}