import Image from "next/image";
import Reveal from "./reveal";

const WRITEUPS = [
  {
    tag: "CVE",
    title: "Privilege Escalation: a sudo Chroot Flaw (CVE-2025-32463)",
    description:
      "A step-by-step walkthrough of a sudo chroot path-resolution flaw used to escalate from a low-priv shell to root.",
    href: "/writeups/escalation.html",
  },
  {
    tag: "DFIR",
    title: "File Investigation: reading a file without trusting its name",
    description:
      "Chaining xxd, strings, exiftool and binwalk to identify and carve a mystery file from its magic bytes.",
    href: "/writeups/File-Investigation.html",
  },
  {
    tag: "LNX",
    title: "The Linux Cheat Sheet",
    description:
      "A living reference: networking, log triage, backups, containers, firewalls, hardening, and remote access — with runnable tutorials.",
    href: "/writeups/linux-cheat-sheet.html",
  },
];

const CERTIFICATIONS = [
  { name: "SEC1", provider: "TryHackMe", status: "In progress" },
  { name: "CJCA", provider: "Hack The Box", status: "In progress" },
];

const CERTIFICATES = [
  { name: "Pre Security", provider: "TryHackMe", icon: "/presecurity.png", date: "10 October 2026", href: "#" },
  { name: "Cyber Security 101", provider: "TryHackMe", icon: "/cybersec101.webp", date: "26 October 2026", href: "#" },
];

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Write Ups", href: "#writeups" },
  { label: "Certificates", href: "#certificates" },
  { label: "Certifications", href: "#certifications" },
];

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

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl font-bold tracking-tight sm:text-[2rem]">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <div id="home" className="flex min-h-screen flex-col text-foreground">
      <header className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4">
        <div className="nav-glass flex items-center justify-between rounded-xl px-5 py-3 sm:px-8">
          <a href="#home" className="flex items-center gap-3">
            <Image
              src="/profile.jpeg"
              alt="Tr0j4nW01F"
              width={44}
              height={44}
              className="rounded-full ring-1 ring-link/40"
            />
            <span className="hidden text-xs font-medium tracking-wide text-muted md:block">
              Software Engineer | Security Researcher | SEC1 | CJCA
            </span>
          </a>
          <nav className="flex gap-4 text-sm sm:gap-8">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-24 px-4 pb-28 pt-16 sm:px-6">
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
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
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

        {/* Write Ups */}
        <section id="writeups">
          <Reveal>
            <SectionTitle>Recent Write Ups</SectionTitle>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {WRITEUPS.map((item, i) => (
              <Reveal key={item.href} delay={i * 100} className="h-full">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  suppressHydrationWarning
                  data-glow={(i + 2) % 5}
                  className="card flex h-full items-center gap-4 p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-card-border bg-black/60 font-mono text-xs font-bold text-link">
                    {item.tag}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted">Tr0j4nW01F</p>
                    <h3 className="mt-0.5 text-lg font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{item.description}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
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
      </main>

      <footer className="border-t border-card-border/60 py-8 text-center text-sm text-muted-2">
        Tr0j4nW01F — built with Next.js
      </footer>
    </div>
  );
}
