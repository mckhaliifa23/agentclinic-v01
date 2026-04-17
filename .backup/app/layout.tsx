import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AgentClinic - Veterinary Clinic for AI Agents',
  description: 'AI Agent Clinic - Diagnose and treat AI agent ailments',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
