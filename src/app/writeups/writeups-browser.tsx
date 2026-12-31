"use client";

import { useEffect, useMemo, useState } from "react";
import Reveal from "../reveal";
import SectionTitle from "../section-title";
import WriteupCard from "../writeup-card";
import type { Writeup, WriteupCategory } from "../writeups-data";

const SECTIONS: { id: string; title: string; category: WriteupCategory }[] = [
  { id: "write-ups", title: "Write Ups", category: "writeup" },
  { id: "cheat-sheet", title: "Cheat Sheet", category: "cheatsheet" },
  { id: "walkthrough", title: "Walkthrough", category: "walkthrough" },
];

// Realistic things a visitor would look for, shown one after another.
const HINTS = [
  "Search write-ups, cheat sheets, tools…",
  "Try “linux hardening”",
  "Try “windows”",
  "Try “AI prompt injection”",
  "Try “sudo privilege escalation”",
  "Try “file investigation”",
  "Try “supply chain”",
];

type Phase = "in" | "out" | "pre";

const OUT_STEP = 45; // ms between words fading out
const IN_STEP = 90; // ms between words fading in
const OUT_FADE = 320;

function useRotatingHint(active: boolean) {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("in");

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let current = idx;
    const loop = setInterval(() => {
      const words = HINTS[current].split(" ").length;
      setPhase("out"); // words fade out one after another
      timers.push(
        setTimeout(() => {
          current = (current + 1) % HINTS.length;
          setIdx(current);
          setPhase("pre"); // all words parked, invisible
          timers.push(setTimeout(() => setPhase("in"), 50)); // fade in word by word
        }, OUT_FADE + (words - 1) * OUT_STEP),
      );
    }, 4200);
    return () => {
      clearInterval(loop);
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return { hint: HINTS[idx], phase };
}

export default function WriteupsBrowser({ items }: { items: Writeup[] }) {
  const [query, setQuery] = useState("");

  const { hint, phase } = useRotatingHint(query === "");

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
      <div className="mx-auto -mb-8 flex w-full max-w-2xl flex-col items-center sm:-mb-12">
        <label htmlFor="writeup-search" className="sr-only">
          Search write-ups
        </label>
        {/* Starts compact, grows smoothly when focused or while a query is typed. */}
        <div
          className={`card-solid relative flex max-w-full items-center rounded-full border transition-[width,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-within:w-full focus-within:border-accent focus-within:shadow-[0_0_0_4px_rgba(46,196,201,0.12)] ${
            query ? "w-full border-accent" : "w-[23rem] border-card-border"
          }`}
        >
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
            aria-label="Search write-ups"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-foreground outline-none placeholder:text-muted-2"
          />
          {!query && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-4 overflow-hidden whitespace-nowrap text-sm text-muted-2 sm:text-base"
            >
              {hint.split(" ").map((word, i) => (
                <span
                  key={`${hint}-${i}`}
                  style={{
                    transitionDelay:
                      phase === "in"
                        ? `${i * IN_STEP}ms`
                        : phase === "out"
                          ? `${i * OUT_STEP}ms`
                          : "0ms",
                  }}
                  className={`mr-[0.3em] inline-block motion-reduce:transition-none ${
                    phase === "pre"
                      ? "translate-y-1.5 opacity-0 blur-[2px] transition-none"
                      : phase === "out"
                        ? "-translate-y-1.5 opacity-0 blur-[2px] transition-[opacity,transform,filter] duration-300 ease-in"
                        : "translate-y-0 opacity-100 blur-0 transition-[opacity,transform,filter] duration-500 ease-out"
                  }`}
                >
                  {word}
                </span>
              ))}
            </span>
          )}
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
