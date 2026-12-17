"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { featureLinks, resourceLinks, searchLinks } from "@/lib/site";

function Caret() {
  return (
    <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
      <path d="M2.2 4.2 6 8l3.8-3.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12.6 12.6 17 17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function Menu({
  label,
  links,
}: {
  label: string;
  links: readonly { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li className="relative" ref={rootRef}>
      <button
        type="button"
        className="flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-sm font-semibold transition-all hover:bg-muted data-[open=true]:bg-muted"
        aria-expanded={open}
        aria-controls={panelId}
        data-open={open}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <Caret />
      </button>
      {open ? (
        <div
          id={panelId}
          className="absolute left-0 top-[calc(100%+8px)] z-30 min-w-56 rounded-xl border border-border bg-white p-2 shadow-sm"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-full px-3 py-1.5 text-sm font-semibold hover:bg-muted"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const hideSignup = pathname === "/pricing" || pathname === "/pricing/";
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSearchOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
    };
  }, [searchOpen]);

  const results = searchLinks.filter((link) =>
    link.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <header className="font-system fixed top-0 right-0 left-0 z-20 py-2">
      <div className="pr-3 lg:mx-auto">
        <div className="flex max-w-full items-center">
          <div className="flex min-w-0 flex-shrink items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 text-sm font-bold whitespace-nowrap transition-all hover:bg-transparent hover:text-brand"
            >
              <Logo />
              <span className="hidden font-semibold md:block">Button Down</span>
            </Link>
            <nav aria-label="Main" className="relative hidden items-center md:flex">
              <ul className="flex items-center gap-0.5">
                <Menu label="Features" links={featureLinks} />
                <Menu label="Resources" links={resourceLinks} />
              </ul>
            </nav>
          </div>
          <div className="flex flex-1 items-center justify-end gap-1 md:gap-3">
            <button
              type="button"
              aria-label="Search"
              className="md:hidden"
              onClick={() => setSearchOpen(true)}
            >
              <span className="flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap transition-all hover:bg-muted">
                <SearchIcon />
                <span className="hidden min-[480px]:inline">Search</span>
              </span>
            </button>
            <Link href="/pricing">
              <span className="block rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap transition-all hover:bg-muted">
                Pricing
              </span>
            </Link>
            <Link href="/login">
              <span className="block rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap transition-all hover:bg-muted">
                Log in
              </span>
            </Link>
            {hideSignup ? null : (
              <Link href="/register">
                <span className="block rounded-full bg-brand px-3 py-1 text-sm font-semibold whitespace-nowrap text-white transition-all hover:bg-brand-hover">
                  <span className="hidden md:block">Build your newsletter</span>
                  <span className="block md:hidden">Sign up</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
      {searchOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={() => setSearchOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={searchId}
            className="mx-auto mt-20 w-[min(100%-2rem,32rem)] rounded-xl border border-border bg-white p-4 shadow-sm"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id={searchId} className="sr-only">
              Search pages
            </h2>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search this demo"
              className="w-full rounded-lg border border-border bg-input px-4 py-3 text-base focus:border-brand focus:outline-none"
            />
            <ul className="mt-3 max-h-80 overflow-auto">
              {results.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-full px-3 py-2 text-sm font-semibold hover:bg-muted"
                    onClick={() => setSearchOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {results.length === 0 ? (
                <li className="px-3 py-2 text-sm text-muted-foreground">No matching pages.</li>
              ) : null}
            </ul>
          </div>
        </div>
      ) : null}
    </header>
  );
}
