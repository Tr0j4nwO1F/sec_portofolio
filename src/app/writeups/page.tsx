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

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-14 px-4 pb-20 pt-10 sm:gap-20 sm:px-6 sm:pb-28 sm:pt-16">
        <h1 className="sr-only">Write Ups</h1>

        <Reveal>
          <p className="mx-auto -mb-8 max-w-2xl text-center text-base leading-relaxed text-muted">
            These are some small tutorials, notes and cheat sheets from my
            learning and research journey, to help you prepare for practical
            certifications or sharpen your skills!
          </p>
        </Reveal>

        {SECTIONS.map((section) => {
          const items = WRITEUPS.filter((w) => w.category === section.category);
          return (
            <section key={section.id} id={section.id}>
              <Reveal>
                <SectionTitle>{section.title}</SectionTitle>
              </Reveal>
              {items.length ? (
                <div className="mt-6 flex flex-col gap-4">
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
