import type { Metadata } from "next";
import Reveal from "../reveal";
import SectionTitle from "../section-title";
import SiteNav from "../site-nav";
import ArticleCard from "../article-card";
import { ARTICLES } from "../articles-data";

export const metadata: Metadata = {
  title: "Articles — Tr0j4nW01F",
  description: "Security articles and guides by Tr0j4nW01F.",
};

export default function ArticlesPage() {
  return (
    <div className="flex min-h-screen flex-col text-foreground">
      <SiteNav page="articles" />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 pb-20 pt-10 sm:px-6 sm:pb-28 sm:pt-16">
        <h1 className="sr-only">Articles</h1>

        <Reveal>
          <p className="mx-auto max-w-2xl text-center text-base leading-relaxed text-muted">
            Practical security guides you can read, print or share: what to do
            when something goes wrong, and how to stay safe in the first place.
          </p>
        </Reveal>

        <section id="articles">
          <Reveal>
            <SectionTitle>Articles</SectionTitle>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((item, i) => (
              <Reveal key={item.href} delay={i * 100} className="h-full">
                <ArticleCard item={item} glow={i} />
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-card-border/60 py-8 text-center text-sm text-muted-2">
        Tr0j4nW01F — built with Next.js
      </footer>
    </div>
  );
}
