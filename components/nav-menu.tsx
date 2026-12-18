"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type MenuId = "features" | "resources";

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Caret() {
  return (
    <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
      <path d="M2.2 4.2 6 8l3.8-3.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const icon = {
  archive: (
    <Glyph>
      <path d="M4 8h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" />
      <path d="M3 8V6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5V8M9 12h6" />
    </Glyph>
  ),
  card: (
    <Glyph>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M3 10h18" />
    </Glyph>
  ),
  bolt: (
    <Glyph>
      <path d="M13 2 5 14h7l-1 8 8-12h-7l1-8Z" />
    </Glyph>
  ),
  code: (
    <Glyph>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />
    </Glyph>
  ),
  chat: (
    <Glyph>
      <path d="M7 18.5 4.5 21l.6-3.2A8 8 0 1 1 7 18.5Z" />
    </Glyph>
  ),
  chart: (
    <Glyph>
      <path d="M5 19V10M12 19V5M19 19v-7" />
    </Glyph>
  ),
  help: (
    <Glyph>
      <circle cx="12" cy="12" r="8" />
      <path d="M9.2 9.4a2.8 2.8 0 1 1 3.6 2.7c-.8.4-1.3.9-1.3 1.8V15" />
      <path d="M12 17.5h.01" />
    </Glyph>
  ),
  book: (
    <Glyph>
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5Z" />
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 8H19" />
    </Glyph>
  ),
  list: (
    <Glyph>
      <path d="M9 7h11M9 12h11M9 17h11" />
      <path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" />
    </Glyph>
  ),
  pencil: (
    <Glyph>
      <path d="M13 5.5 16.5 9 8 17.5H4.5V14Z" />
      <path d="m12 6.5 3.5 3.5" />
    </Glyph>
  ),
};

const menus: Record<
  MenuId,
  {
    label: string;
    items: { href: string; title: string; description: string; icon: ReactNode }[];
    footer: { href: string; label: string } | { action: "search"; label: string };
  }
> = {
  features: {
    label: "Features",
    items: [
      { href: "/features/archives", title: "Archives", description: "Public archive of your emails", icon: icon.archive },
      { href: "/features/paid-subscriptions", title: "Paid subscriptions", description: "With zero fees", icon: icon.card },
      { href: "/features/automation", title: "Automations", description: "Drip sequences and more", icon: icon.bolt },
      { href: "/features/api", title: "API", description: "Build on top of Button Down", icon: icon.code },
      { href: "/features/comments", title: "Comments", description: "Let readers reply and discuss", icon: icon.chat },
      { href: "/features/analytics", title: "Analytics", description: "Track your growth", icon: icon.chart },
    ],
    footer: { href: "/features", label: "View all features" },
  },
  resources: {
    label: "Resources",
    items: [
      { href: "/support", title: "Help Center", description: "Answers to your questions", icon: icon.help },
      { href: "/docs", title: "Docs", description: "Platform documentation", icon: icon.book },
      { href: "/changelog", title: "Changelog", description: "Releases and updates", icon: icon.list },
      { href: "/blog", title: "Blog", description: "Insights and stories", icon: icon.pencil },
    ],
    footer: { action: "search", label: "Search the site" },
  },
};

const order: MenuId[] = ["features", "resources"];

function MenuLink({
  href,
  title,
  description,
  icon,
  onNavigate,
}: {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors duration-150 ease-out hover:bg-muted"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground transition-colors group-hover:text-foreground">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-xs leading-none font-medium text-foreground">{title}</span>
        <span className="text-xs whitespace-nowrap text-muted-foreground">{description}</span>
      </span>
    </Link>
  );
}

export function NavMenu({ onSearch }: { onSearch: () => void }) {
  const [open, setOpen] = useState<MenuId | null>(null);
  const [menu, setMenu] = useState<MenuId>("features");
  const [motion, setMotion] = useState<"fade" | "slide">("fade");
  const [height, setHeight] = useState(0);
  const openRef = useRef<MenuId | null>(null);
  const frameRef = useRef<number | null>(null);
  const paneRefs = useRef<Record<MenuId, HTMLDivElement | null>>({ features: null, resources: null });
  const panelId = useId();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        openRef.current = null;
        setMotion("fade");
        setOpen(null);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function show(id: MenuId) {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    if (openRef.current === id) return;
    const current = openRef.current;
    const nextHeight = paneRefs.current[id]?.offsetHeight ?? 0;
    if (current && current !== id) {
      setMotion("slide");
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        openRef.current = id;
        setMenu(id);
        setHeight(nextHeight);
        setOpen(id);
      });
      return;
    }
    openRef.current = id;
    setMotion("fade");
    setMenu(id);
    setHeight(nextHeight);
    setOpen(id);
  }

  function hide() {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    openRef.current = null;
    setMotion("fade");
    setOpen(null);
  }

  const shown = open ?? menu;

  return (
    <div
      className="relative"
      onMouseLeave={hide}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) hide();
      }}
    >
      <ul className="flex items-center gap-0.5">
        {order.map((id) => (
          <li key={id}>
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-muted data-[open=true]:bg-muted"
              aria-expanded={open === id}
              aria-controls={panelId}
              data-open={open === id}
              onMouseEnter={() => show(id)}
              onFocus={() => show(id)}
              onClick={(event) => {
                if (event.detail !== 0) return;
                if (openRef.current === id) hide();
                else show(id);
              }}
            >
              {menus[id].label}
              <Caret />
            </button>
          </li>
        ))}
      </ul>
      <div
        id={panelId}
        className={`absolute top-full left-0 z-30 pt-4 ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        onMouseEnter={() => openRef.current && show(openRef.current)}
      >
        <div
          className="nav-panel w-[480px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl bg-sidebar shadow-lg ring-1 ring-border"
          data-state={open ? "open" : "closed"}
          data-motion={motion}
          data-menu={shown}
          style={{ height: height || undefined }}
          aria-hidden={!open}
          inert={!open}
        >
          <div
            className={`nav-track flex w-[200%] items-start ${motion === "slide" ? "nav-track-slide" : ""}`}
            style={{ transform: `translate3d(${shown === "resources" ? "-50%" : "0"}, 0, 0)` }}
          >
            {order.map((id) => {
              const section = menus[id];
              return (
                <div
                  key={id}
                  data-pane={id}
                  ref={(node) => {
                    paneRefs.current[id] = node;
                  }}
                  className="nav-pane w-1/2 shrink-0"
                  inert={shown !== id}
                >
                  <ul className="grid grid-cols-2 gap-0.5 p-3 pb-0">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <MenuLink {...item} onNavigate={hide} />
                      </li>
                    ))}
                  </ul>
                  <div className="px-6 pt-0 pb-4">
                    {"action" in section.footer ? (
                      <button
                        type="button"
                        className="text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
                        onClick={() => {
                          hide();
                          onSearch();
                        }}
                      >
                        {section.footer.label} →
                      </button>
                    ) : (
                      <Link
                        href={section.footer.href}
                        onClick={hide}
                        className="text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
                      >
                        {section.footer.label} →
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
