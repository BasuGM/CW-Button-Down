import Link from "next/link";
import { Logo } from "@/components/logo";
import { footerColumns } from "@/lib/site";

const social = [
  { label: "GitHub", path: "M8 14.5c-3.2.4-4.5-1.5-4.5-1.5.8-2 2.2-2.2 2.2-2.2.8-.6 1.6.1 1.6.1.6 1.6 2 1.1 2.5.8.1-.6.4-1.1.7-1.4-2.4-.3-4.9-1.2-4.9-5.3 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 .1a10 10 0 0 1 5.4 0c2.1-.4 3-.1 3-.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.1-2.5 5-4.9 5.3.4.3.7.9.7 1.9 0 1.4 0 2.5 0 2.8 0 .4.4 1 1.4.8 2.3-.3 4-1.5 4-1.5S19.2 15 16 14.5" },
  { label: "LinkedIn", path: "M6.5 9.5H4V20h2.5V9.5zM5.2 4.5A1.6 1.6 0 1 0 5.2 7.7 1.6 1.6 0 0 0 5.2 4.5zM20 20h-2.5v-5.6c0-1.6-.6-2.6-2-2.6-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9V20H11V9.5h2.4v1.4c.4-.7 1.4-1.7 3.3-1.7 2.4 0 4.3 1.6 4.3 5.1V20z" },
  { label: "Mastodon", path: "M16.2 6.2c-1.3-.6-2.6-.6-2.6-.6-2.4 0-3.6 1.2-3.6 1.2l.1 6.4h1.6V9.4s.7-.8 1.8-.8 1.6.5 1.6.5v2.2h1.5V8.8s.5-1.2 1.7-1.2 1.6.6 1.6.6v4.6c0 2.2-1.4 3.4-1.4 3.4-1.6.8-3.2.7-3.2.7-2.6-.1-3.4-1.6-3.4-1.6l.1-1.3h1.6" },
  { label: "Bluesky", path: "M8.2 7.2c1.4 1 2.8 3.1 3.8 4.2 1-1.1 2.4-3.2 3.8-4.2 1.1-.8 2.9-1.4 2.9.5 0 .4-.2 3.2-.4 3.7-.5 1.6-2.2 2-3.7 1.8 2.7.4 3.4 1.9 1.9 3.3-2.8 2.6-4.1-1.6-4.4-2.1-.1-.1-.1-.2-.1 0-.3.5-1.6 4.7-4.4 2.1-1.5-1.4-.8-2.9 1.9-3.3-1.5.2-3.2-.2-3.7-1.8-.2-.5-.4-3.3-.4-3.7 0-1.9 1.8-1.3 2.8-.5z" },
  { label: "Threads", path: "M12.4 6.2c1.6 0 2.8.4 3.6 1.2l-1 1.2c-.6-.6-1.4-.9-2.5-.9-2.1 0-3.3 1.4-3.3 3.6 0 2.1 1.1 3.4 3.1 3.4 1.3 0 2.2-.5 2.8-1.4-.6-.2-1.2-.6-1.2-1.3 0-.8.7-1.3 1.7-1.3h.4c1.3 0 2.2.9 2.2 2.3 0 2.6-2.2 4.4-5.6 4.4-3.5 0-5.8-2.2-5.8-5.6 0-3.5 2.4-6 6.2-6z" },
  { label: "Twitter", path: "M6 6.5h2.4l2.3 3.2 2.6-3.2H16l-4 4.7L16.2 17.5h-2.4l-2.6-3.5-2.9 3.5H6.2l4.3-5.1L6 6.5z" },
  { label: "Facebook", path: "M13.2 6.2V8h2.1l-.3 2.2h-1.8V18h-2.4v-7.8H9.2V8h1.6V6.6c0-1.6.9-2.6 2.6-2.6.7 0 1.4.1 1.4.1v2.1h-.8c-.8 0-1 .4-1 .9z" },
];

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-t-border bg-sidebar">
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_2.5fr]">
          <div className="space-y-4 text-center sm:text-left">
            <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold">
              <Logo className="size-7" />
              Button Down
            </Link>
            <p className="mx-auto max-w-xs text-muted-foreground sm:mx-0">
              The <em>last</em> email platform you’ll switch to.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-muted-foreground sm:justify-start">
              {social.map((item) => (
                <a
                  key={item.label}
                  href="#social"
                  aria-label={item.label}
                  className="transition-colors hover:text-foreground"
                >
                  <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                    <path d={item.path} fill="currentColor" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="mb-3 text-sm font-semibold text-foreground">{column.title}</h3>
                <ul className="space-y-2 text-sm">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Button Down. All rights reserved; have a lovely day.</p>
          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-foreground">
              Terms of service
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
