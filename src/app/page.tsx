import Image from "next/image";
import Link from "next/link";
import Reveal from "./reveal";
import SectionTitle from "./section-title";
import SiteNav from "./site-nav";
import ArticleCard from "./article-card";
import { RECENT_WRITEUPS } from "./writeups-data";
import { ARTICLES, HOME_ARTICLES_LIMIT } from "./articles-data";

const CERTIFICATIONS = [
  { name: "SEC1", provider: "TryHackMe", status: "In progress" },
  { name: "CJCA", provider: "Hack The Box", status: "In progress" },
];

// Newest first: sorted by the earned date, so just add new entries anywhere.
const CERTIFICATES = [
  { name: "Pre Security", provider: "TryHackMe", icon: "/presecurity.png", date: "10 October 2026", href: "#" },
  { name: "Cyber Security 101", provider: "TryHackMe", icon: "/cybersec101.webp", date: "26 October 2026", href: "#" },
].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-9 w-9">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.7.83.58C20.56 21.79 24 17.3 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
      <path d="M18.9 2H22l-7.6 8.68L23.3 22h-7.1l-5.56-7.27L4.3 22H1.2l8.13-9.29L1 2h7.28l5.02 6.65L18.9 2Zm-1.25 18h1.75L7.45 3.9H5.57L17.65 20Z" />
    </svg>
  );
}

function Divider() {
  return (
    <div
      aria-hidden="true"
      className="hidden h-full flex-col items-center justify-center gap-1 sm:flex"
    >
      <span className="h-16 w-px bg-gradient-to-b from-transparent to-card-border" />
      <span className="h-2 w-2 rotate-45 border border-muted-2" />
      <span className="h-16 w-px bg-gradient-to-t from-transparent to-card-border" />
    </div>
  );
}

const KIND_LABEL = {
  writeup: "Write-up",
  cheatsheet: "Cheat sheet",
  walkthrough: "Walkthrough",
} as const;

export default function Home() {
  return (
    <div id="home" className="flex min-h-screen flex-col text-foreground">
      <SiteNav page="home" />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-4 pb-20 pt-10 sm:gap-24 sm:px-6 sm:pb-28 sm:pt-16">
        {/* Hero */}
        <section className="flex flex-col items-center gap-10 md:flex-row md:justify-center md:gap-14">
          <Reveal>
            <div className="avatar-float rounded-full p-1.5 shadow-[0_0_60px_rgba(46,196,201,0.35),0_0_90px_rgba(228,124,240,0.2)] ring-2 ring-link/30">
              <Image
                src="/profile.jpeg"
                alt="Tr0j4nW01F avatar"
                width={160}
                height={160}
                className="rounded-full"
                priority
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="max-w-xl text-center md:text-left">
            <h1 className="text-4xl font-bold tracking-tight min-[400px]:text-5xl sm:text-6xl">
              Tr0j4nW01F
            </h1>
            <p className="mt-2 text-lg">
              <span className="glitch" data-text="Always be curious ...">
                Always be curious ...
              </span>
            </p>
            <p className="mt-3 font-mono text-sm tracking-wide text-muted-2">
              Software Engineer · Security Researcher
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Welcome to my corner of the web — write-ups, labs and notes on
              offensive and defensive security.{" "}
              <span className="text-link">Let&apos;s keep the internet safe</span>
            </p>
          </Reveal>
        </section>

        {/* Achievement */}
        <section aria-label="Achievement">
          <Reveal>
            <div
              suppressHydrationWarning
              data-glow="3"
              className="card mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 py-6 text-center sm:flex-row sm:gap-8 sm:text-left"
            >
              <Image
                src="/trophy-top1.svg"
                alt="Gold trophy with a laurel wreath"
                width={150}
                height={158}
                unoptimized
                className="h-32 w-auto shrink-0 drop-shadow-[0_0_24px_rgba(255,200,70,0.35)] sm:h-36"
              />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#ffd25a]">
                  Achievement
                </p>
                <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                  Top 1% worldwide on TryHackMe
                </h2>
                <p className="mt-2 text-sm text-muted sm:text-base">
                  Ranked among the best 1% of learners on the platform
                  internationally, through hands-on labs, rooms and
                  challenges.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Social cards */}
        <section className="grid items-stretch gap-4 sm:grid-cols-[1fr_auto_1fr] sm:gap-8">
          <Reveal delay={0}>
            <a
              href="https://github.com/Tr0j4nwO1F"
              target="_blank"
              rel="noopener noreferrer"
              suppressHydrationWarning
                  data-glow="0"
              className="card flex h-full flex-col items-center gap-4 px-6 py-6 text-center"
            >
              <GithubIcon />
              <p className="text-sm text-foreground/90">
                Check out my open-source projects, write-ups and labs on GitHub.
              </p>
              <span className="btn mt-auto bg-gradient-to-r from-[#2ec4c9] to-[#4a90e0]">Follow</span>
            </a>
          </Reveal>
          <Divider />
          <Reveal delay={120}>
            <a
              href="https://x.com/tr0jan_w01f"
              target="_blank"
              rel="noopener noreferrer"
              suppressHydrationWarning
                  data-glow="1"
              className="card flex h-full flex-col items-center gap-4 px-6 py-6 text-center"
            >
              <XIcon />
              <p className="text-sm text-foreground/90">
                Updates, findings and notes on cybersecurity over on X.
              </p>
              <span className="btn mt-auto bg-gradient-to-r from-[#7b80e8] to-[#e47cf0]">Follow</span>
            </a>
          </Reveal>
        </section>

        {/* Certificates */}
        <section id="certificates">
          <Reveal>
            <SectionTitle>Certificates</SectionTitle>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATES.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 100} className="h-full">
                <div suppressHydrationWarning
                  data-glow={i % 5} className="card flex h-full flex-col gap-4 p-5">
                  <h3 className="text-center text-lg font-bold">{cert.name}</h3>
                  <div className="flex items-center justify-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black/40">
                      <Image
                        src={cert.icon}
                        alt={cert.name}
                        width={56}
                        height={56}
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <div className="flex min-w-0 flex-col">
                      <span className="text-sm text-muted">{cert.provider}</span>
                      <span className="mt-1 text-xs text-muted-2">
                        Earned {cert.date}
                      </span>
                      <a
                        href={cert.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 text-sm font-medium text-link hover:underline"
                      >
                        View Certificate →
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications">
          <Reveal>
            <SectionTitle>Certifications</SectionTitle>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 100} className="h-full">
                <div suppressHydrationWarning
                  data-glow={(i + 2) % 5} className="card flex h-full items-center justify-between gap-4 p-5">
                  <div className="flex flex-col">
                    <h3 className="text-lg font-bold">{cert.name}</h3>
                    <span className="text-sm text-muted">{cert.provider}</span>
                  </div>
                  <span className="flex items-center gap-2 rounded-full border border-card-border bg-black/40 px-3 py-1 text-xs font-medium text-muted">
                    <span className="pulse-dot h-2 w-2 rounded-full bg-link" />
                    {cert.status}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Articles */}
        <section id="articles">
          <Reveal>
            <SectionTitle>Articles</SectionTitle>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.slice(0, HOME_ARTICLES_LIMIT).map((item, i) => (
              <Reveal key={item.href} delay={i * 100} className="h-full">
                <ArticleCard item={item} glow={i} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6">
            <Link
              href="/articles"
              className="text-sm font-medium text-link hover:underline"
            >
              View all articles →
            </Link>
          </Reveal>
        </section>

        {/* Write Ups */}
        <section id="writeups">
          <Reveal>
            <SectionTitle>Recent Write Ups</SectionTitle>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {RECENT_WRITEUPS.map((item, i) => (
              <Reveal key={item.href} delay={i * 100} className="h-full">
                <ArticleCard
                  item={item}
                  glow={i + 2}
                  kind={KIND_LABEL[item.category]}
                  cta={null}
                  compact
                />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6">
            <Link
              href="/writeups"
              className="text-sm font-medium text-link hover:underline"
            >
              View all write ups →
            </Link>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-card-border/60 py-8 text-center text-sm text-muted-2">
        Tr0j4nW01F — built with Next.js
      </footer>
    </div>
  );
}
