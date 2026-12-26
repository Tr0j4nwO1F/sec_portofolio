import Image from "next/image";
import Link from "next/link";

type Page = "home" | "writeups";

export default function SiteNav({ page }: { page: Page }) {
  // On the home page the section links are in-page anchors; elsewhere they
  // go back to the home page first.
  const base = page === "home" ? "" : "/";
  const links = [
    { label: "Home", href: page === "home" ? "#home" : "/" },
    { label: "Certificates", href: `${base}#certificates` },
    { label: "Certifications", href: `${base}#certifications` },
  ];

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4">
      <div className="nav-glass flex items-center justify-between rounded-xl px-5 py-3 sm:px-8">
        <Link
          href={page === "home" ? "#home" : "/"}
          className="flex items-center gap-3"
        >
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
        </Link>
        <nav className="flex gap-4 text-sm sm:gap-8">
          {links.map((item) => (
            <Link key={item.label} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
          <Link
            href="/writeups"
            className="nav-link"
            aria-current={page === "writeups" ? "page" : undefined}
          >
            Write Ups
          </Link>
        </nav>
      </div>
    </header>
  );
}
