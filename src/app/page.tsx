import Image from "next/image";

const WRITEUPS = [
  {
    title: "Privilege Escalation: a sudo Chroot Flaw (CVE-2025-32463)",
    description:
      "A step-by-step walkthrough of a sudo chroot path-resolution flaw used to escalate from a low-priv shell to root.",
    href: "https://github.com/Tr0j4nwO1F/WriteUps/blob/main/AoC/escalation.html",
  },
  {
    title: "File Investigation: reading a file without trusting its name",
    description:
      "Chaining xxd, strings, exiftool and binwalk to identify and carve a mystery file from its magic bytes.",
    href: "https://github.com/Tr0j4nwO1F/WriteUps/blob/main/AoC/File-Investigation.html",
  },
  {
    title: "The Linux Cheat Sheet",
    description:
      "A living reference: networking, log triage, backups, containers, firewalls, hardening, and remote access — with runnable tutorials.",
    href: "https://github.com/Tr0j4nwO1F/WriteUps/blob/main/Cheat_Sheets/linux-cheat-sheet.html",
  },
];

const CERTIFICATIONS = [
  { name: "SEC1", provider: "TryHackMe", status: "IN PROGRESS" },
  { name: "CJCA", provider: "Hack The Box", status: "IN PROGRESS" },
];

const CERTIFICATES = [
  { name: "Pre Security", provider: "TRYHACKME", icon: "/presecurity.png", href: "#" },
  { name: "Cyber Security 101", provider: "TRYHACKME", icon: "/cybersec101.webp", href: "#" },
];

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.7.83.58C20.56 21.79 24 17.3 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
      <path d="M18.9 2H22l-7.6 8.68L23.3 22h-7.1l-5.56-7.27L4.3 22H1.2l8.13-9.29L1 2h7.28l5.02 6.65L18.9 2Zm-1.25 18h1.75L7.45 3.9H5.57L17.65 20Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-8">
        <a href="/" className="flex items-center gap-3">
          <Image
            src="/profile.jpeg"
            alt="Tr0j4nW01F"
            width={36}
            height={36}
            className="rounded-full"
          />
          <span className="font-mono text-sm text-muted">Tr0j4nW01F</span>
        </a>
        <nav className="flex gap-6 text-sm text-muted">
          <a href="#writeups" className="transition-colors hover:text-foreground">
            Recent Write Ups
          </a>
          <a href="#certificates" className="transition-colors hover:text-foreground">
            Certificates
          </a>
          <a href="#certifications" className="transition-colors hover:text-foreground">
            Certifications
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-28 px-6 pb-28">
        {/* Hero */}
        <section className="flex flex-col items-center pt-10 text-center">
          <Image
            src="/profile.jpeg"
            alt="Tr0j4nW01F avatar"
            width={128}
            height={128}
            className="rounded-full ring-2 ring-card-border"
            priority
          />
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Tr0j4nW01F
          </h1>
          <p className="mt-3 bg-gradient-to-r from-teal via-violet to-pink bg-clip-text text-lg font-medium text-transparent">
            Breaking things to understand how to defend them
          </p>
          <p className="mt-2 font-mono text-xs tracking-wide text-muted-2">
            SEC1 · CJCA · Full-Stack Developer
          </p>

          <div className="mt-10 grid w-full gap-4 sm:grid-cols-2">
            <a
              href="https://github.com/Tr0j4nwO1F"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-card-border bg-card px-6 py-5 text-left transition-colors hover:border-teal/60"
            >
              <div>
                <p className="font-semibold">Follow</p>
                <p className="mt-1 text-sm text-muted">
                  Write-ups, labs and tools on GitHub
                </p>
              </div>
              <GithubIcon />
            </a>
            <a
              href="https://twitter.com/Tr0j4nwO1F"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-card-border bg-card px-6 py-5 text-left transition-colors hover:border-pink/60"
            >
              <div>
                <p className="font-semibold">Follow</p>
                <p className="mt-1 text-sm text-muted">
                  Updates and notes on Twitter / X
                </p>
              </div>
              <XIcon />
            </a>
          </div>
        </section>

        {/* Recent Write Ups */}
        <section id="writeups">
          <h2 className="text-2xl font-bold">Recent Write Ups</h2>
          <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-teal to-violet" />
          <ul className="mt-8 flex flex-col divide-y divide-card-border">
            {WRITEUPS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1 py-6 transition-colors"
                >
                  <h3 className="font-semibold group-hover:text-teal">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted">{item.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Certificates */}
        <section id="certificates">
          <h2 className="text-2xl font-bold">Certificates</h2>
          <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-teal to-violet" />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center justify-between rounded-lg border border-card-border bg-card px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md bg-card">
                    <Image
                      src={cert.icon}
                      alt={cert.name}
                      width={32}
                      height={32}
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-semibold">{cert.name}</span>
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-teal hover:underline"
                    >
                      View Certificate
                    </a>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold tracking-wide text-muted">
                  {cert.provider}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications">
          <h2 className="text-2xl font-bold">Certifications</h2>
          <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-teal to-violet" />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center justify-between rounded-lg border border-card-border bg-card px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-violet" />
                  <span className="font-semibold">{cert.name}</span>
                  <span className="text-sm text-muted">{cert.provider}</span>
                </div>
                <span className="font-mono text-xs font-semibold tracking-wide text-violet">
                  {cert.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-card-border py-8 text-center text-sm text-muted-2">
        Tr0j4nW01F — built with Next.js
      </footer>
    </div>
  );
}
