import type { RedirectTarget } from "@repo/shared-types";
import { Typography } from "@repo/ui/core/typography";

const webUrl = process.env.NEXT_PUBLIC_WEB_URL ?? "http://localhost:3000";

const quickLinks: RedirectTarget[] = [
  {
    id: "web",
    label: "Web App",
    description: "Return to the main user-facing Next.js web application.",
    href: webUrl,
    badge: "Port 3000",
  },
  {
    id: "dev",
    label: "Developer Playground",
    description: "Open the (dev)/playground route in the web app.",
    href: `${webUrl}/playground`,
    badge: "/playground",
  },
];

export default function AdminHomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-8 px-6 py-16">
      <header className="space-y-3">
        <Typography variant="code">apps/admin</Typography>
        <Typography variant="h1">Project-Armin Admin</Typography>
        <Typography variant="muted">
          Standalone Next.js administration portal sharing{" "}
          <Typography variant="code">@repo/ui</Typography> and{" "}
          <Typography variant="code">@repo/shared-types</Typography>.
        </Typography>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {quickLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className="rounded-xl border border-neutral-200 bg-white p-6 transition hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600"
          >
            <div className="mb-2 flex items-center justify-between">
              <Typography variant="h3">{link.label}</Typography>
              {link.badge ? <Typography variant="code">{link.badge}</Typography> : null}
            </div>
            <Typography variant="muted">{link.description}</Typography>
          </a>
        ))}
      </section>
    </main>
  );
}
