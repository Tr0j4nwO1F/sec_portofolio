"use client";

import { useMemo, useState } from "react";
import Reveal from "../reveal";
import SectionTitle from "../section-title";
import WriteupCard from "../writeup-card";
import type { Writeup, WriteupCategory } from "../writeups-data";

const SECTIONS: { id: string; title: string; category: WriteupCategory }[] = [
  { id: "write-ups", title: "Write Ups", category: "writeup" },
  { id: "cheat-sheet", title: "Cheat Sheet", category: "cheatsheet" },
  { id: "walkthrough", title: "Walkthrough", category: "walkthrough" },
];

export default function WriteupsBrowser({ items }: { items: Writeup[] }) {
  const [query, setQuery] = useState("");

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = useMemo(
    () =>
      items.filter((w) => {
        const hay = `${w.title} ${w.description} ${w.tag}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, query],
  );

  return (
    <>
      <div className="mx-auto -mb-8 w-full max-w-2xl sm:-mb-12">
        <label htmlFor="writeup-search" className="sr-only">
          Search write-ups
        </label>
        <div className="card-solid relative flex items-center rounded-full border border-card-border focus-within:border-accent">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none ml-4 h-5 w-5 shrink-0 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="writeup-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search write-ups, cheat sheets, tools…"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-foreground outline-none placeholder:text-muted-2"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="mr-3 rounded-full px-2 py-1 text-sm text-muted hover:text-foreground"
            >
              ✕
            </button>
          )}
        </div>
        {terms.length > 0 && (
          <p className="mt-3 text-center text-sm text-muted" aria-live="polite">
            {filtered.length} result{filtered.length === 1 ? "" : "s"}
          </p>
        )}
      </div>

      {terms.length > 0 && filtered.length === 0 && (
        <p className="text-center text-muted">
          No match for &ldquo;{query}&rdquo;. Try another keyword.
        </p>
      )}

      {SECTIONS.map((section) => {
        const list = filtered.filter((w) => w.category === section.category);
        if (terms.length > 0 && list.length === 0) return null;
        return (
          <section key={section.id} id={section.id}>
            <Reveal>
              <SectionTitle>{section.title}</SectionTitle>
            </Reveal>
            {list.length ? (
              <div className="mt-6 flex flex-col gap-4">
                {list.map((item, i) => (
                  <Reveal key={item.href} delay={i * 100} className="h-full">
                    <WriteupCard item={item} glow={i + 2} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-muted">Coming soon.</p>
            )}
          </section>
        );
      })}
    </>
  );
}
