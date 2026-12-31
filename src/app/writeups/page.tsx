import type { Metadata } from "next";
import Reveal from "../reveal";
import SiteNav from "../site-nav";
import WriteupsBrowser from "./writeups-browser";
import { WRITEUPS } from "../writeups-data";

export const metadata: Metadata = {
  title: "Write Ups — Tr0j4nW01F",
  description: "Write-ups, cheat sheets and walkthroughs by Tr0j4nW01F.",
};

export default function WriteUpsPage() {
  return (
    <div className="flex min-h-screen flex-col text-foreground">
      <SiteNav page="writeups" />

      <main className="wrap flex flex-1 flex-col gap-14 pb-20 pt-10 sm:gap-20 sm:pb-28 sm:pt-16">
        <h1 className="sr-only">Write Ups</h1>

        <Reveal>
          <p className="mx-auto -mb-8 max-w-2xl text-center text-base leading-relaxed text-muted">
            These are some small tutorials, notes and cheat sheets from my
            learning and research journey, to help you prepare for practical
            certifications or sharpen your skills!
          </p>
        </Reveal>

        <WriteupsBrowser items={WRITEUPS} />
      </main>

      <footer className="border-t border-card-border/60 py-8 text-center text-sm text-muted-2">
        Tr0j4nW01F — built with Next.js
      </footer>
    </div>
  );
}
