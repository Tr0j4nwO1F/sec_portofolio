import type { Metadata } from "next";
import Reveal from "../reveal";
import SectionTitle from "../section-title";
import SiteNav from "../site-nav";
import WriteupCard from "../writeup-card";
import { WRITEUPS, type WriteupCategory } from "../writeups-data";

export const metadata: Metadata = {
  title: "Write Ups — Tr0j4nW01F",
  description: "Write-ups, cheat sheets and walkthroughs by Tr0j4nW01F.",
};

const SECTIONS: { id: string; title: string; category: WriteupCategory }[] = [
  { id: "write-ups", title: "Write Ups", category: "writeup" },
  { id: "cheat-sheet", title: "Cheat Sheet", category: "cheatsheet" },
  { id: "walkthrough", title: "Walkthrough", category: "walkthrough" },
];

export default function WriteUpsPage() {
  return (
    <div className="flex min-h-screen flex-col text-foreground">
      <SiteNav page="writeups" />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-4 pb-28 pt-16 sm:px-6">
        <h1 className="sr-only">Write Ups</h1>

        {SECTIONS.map((section) => {
          const items = WRITEUPS.filter((w) => w.category === section.category);
          return (
            <section key={section.id} id={section.id}>
              <Reveal>
                <SectionTitle>{section.title}</SectionTitle>
              </Reveal>
              {items.length ? (
                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, i) => (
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
      </main>

      <footer className="border-t border-card-border/60 py-8 text-center text-sm text-muted-2">
        Tr0j4nW01F — built with Next.js
      </footer>
    </div>
  );
}
