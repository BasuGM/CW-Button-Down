"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { addOns, priceForSubscribers } from "@/lib/pricing";

const MIN = 100;
const MAX = 100_000;

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const includeIcons = [
  "M5 19V5h10l4 4v10H5zM9 10h6M9 14h4",
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.8 2.5 15.2 0 18M12 3c-2.5 2.8-2.5 15.2 0 18",
  "M6 4h8l4 4v12H6zM8 13h8M8 17h5",
  "M8 11V8a4 4 0 0 1 8 0v3M6 11h12v8H6z",
];

const addonIcons = [
  "M5 7h14M5 12h14M5 17h8",
  "M4 8h16v10H4zM8 8V6a4 4 0 0 1 8 0v2",
  "M6 16c2-4 10-4 12 0M8 9h.01M16 9h.01",
  "M4 16V6h4l2 3h10v7z",
  "M5 7h14v12H5zM5 11h14",
  "M12 4l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z",
  "M7 4h10v16H7zM9 8h6",
  "M4 8h16v10H4zM8 8V6h8v2",
  "M5 6h6v6H5zM13 6h6v6h-6zM5 14h6v6H5z",
  "M5 8h14M8 8v10M12 8v10M16 8v6",
  "M4 16l8-10 8 10",
  "M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM4 19c.4-3 2.2-4 4-4s3.6 1 4 4M13 19c.3-2 1.4-3 2.8-3 1.2 0 2.2.7 2.7 2.4",
];

function Dotted({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="border-b border-dotted border-b-brand no-underline">
      {children}
    </Link>
  );
}

export function PricingCalculator() {
  const [count, setCount] = useState(100);
  const [enabled, setEnabled] = useState<string[]>([]);

  const base = priceForSubscribers(count);
  const price = useMemo(() => {
    if (base === null) return null;
    return enabled.reduce<number>((current, id) => {
      const addon = addOns.find((item) => item.id === id);
      return addon ? Math.max(current, addon.threshold) : current;
    }, base);
  }, [base, enabled]);

  const fill = ((Math.min(count, MAX) - MIN) / (MAX - MIN)) * 100;

  function setSubscribers(value: number) {
    const next = Math.min(MAX, Math.max(0, Math.round(value)));
    setCount(next);
  }

  const headline =
    count > MAX
      ? "Contact us for a custom quote."
      : price === 0
        ? "Absolutely nothing for your first 100 subscribers."
        : `$${price}/month.`;

  return (
    <div className="mx-auto mb-20 max-w-screen-xl px-4 text-lg">
      <div className="mx-auto rounded-xl border border-[#d1d5dc] bg-[#f3f4f6] px-6 py-8 shadow-sm lg:-mx-12">
        <h2 className="mt-4 text-center text-xl font-bold">About how many subscribers do you have?</h2>
        <div className="mx-auto mt-4 max-w-sm px-4">
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={100}
            value={Math.min(count, MAX)}
            aria-label="Number of subscribers"
            className="subscriber-range w-full cursor-pointer"
            style={{ ["--range-fill" as string]: `${fill}%` }}
            onChange={(event) => setSubscribers(Number(event.target.value))}
          />
          <div className="relative mt-2 flex items-center justify-center gap-2 text-center text-2xl font-bold">
            <label className="sr-only" htmlFor="subscriber-count">
              Number of subscribers
            </label>
            <input
              id="subscriber-count"
              inputMode="numeric"
              value={count.toLocaleString("en-US")}
              onChange={(event) => {
                const digits = event.target.value.replace(/[^\d]/g, "");
                setSubscribers(digits ? Number(digits) : 0);
              }}
              className="w-[7ch] rounded-md border border-border bg-white px-2 py-0 text-center leading-[1.1em] font-bold tabular-nums transition-colors hover:border-brand focus:border-brand focus:outline-none"
            />
            <span>subscribers</span>
          </div>
        </div>
        <h2 className="mt-8 text-center text-xl">Button Down will cost you:</h2>
        <h2 className="mx-auto mt-6 max-w-xl text-center text-3xl font-black leading-none tracking-[-0.03em] lg:text-4xl">{headline}</h2>
        <div className="grid gap-x-8 px-4 pt-8 pb-4 text-foreground md:px-8 md:pb-8 lg:grid-cols-2">
          <div>
            <div className="col-span-2 font-bold">That price includes:</div>
            <ul className="mt-2 space-y-2">
              <li className="flex items-center gap-2">
                <Icon d={includeIcons[0]} />
                <span>
                  <Dotted href="/features/markdown">Rich text</Dotted> or{" "}
                  <Dotted href="/features/markdown">markdown</Dotted> editor
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Icon d={includeIcons[1]} />
                <span>
                  Send from a <Dotted href="/features/custom-domain">custom domain</Dotted>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Icon d={includeIcons[2]} />
                <span>
                  Hosted <Dotted href="/features/archives">newsletter archives</Dotted>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Icon d={includeIcons[3]} />
                <Dotted href="/features/privacy">Privacy-first</Dotted>
              </li>
            </ul>
          </div>
          <div className="mt-6 lg:mt-0">
            <div className="font-bold">Add-ons:</div>
            <ul className="mt-2 space-y-1.5">
              {addOns.map((addon, index) => {
                const covered = price !== null && price >= addon.threshold;
                const on = enabled.includes(addon.id);
                const gap = price === null ? addon.threshold : Math.max(addon.threshold - (price ?? 0), 0);
                return (
                  <li key={addon.id} className="flex items-center gap-2">
                    <Icon d={addonIcons[index]} />
                    <Dotted href={addon.href}>{addon.label}</Dotted>
                    <span className="ml-auto text-sm text-gray-500">
                      {covered && (on || (price ?? 0) >= addon.threshold) && gap === 0 ? "Included" : `+$${gap}/month`}
                    </span>
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-label={on ? `Remove ${addon.label}` : `Add ${addon.label}`}
                      className="grid size-6 place-items-center rounded-full border border-border text-brand hover:border-brand"
                      onClick={() =>
                        setEnabled((current) =>
                          current.includes(addon.id)
                            ? current.filter((id) => id !== addon.id)
                            : [...current, addon.id],
                        )
                      }
                    >
                      <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
                        {on ? (
                          <path d="M3 8.5 6.2 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        ) : (
                          <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        )}
                      </svg>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
