import Image from "next/image";
import Link from "next/link";

type Page = "home" | "writeups";

export default function SiteNav({ page }: { page: Page }) {
  // On the home page the section links are in-page anchors; elsewhere they
  // go back to the home page first.
  const base = page === "home" ? "" : "/";
  const homeHref = page === "home" ? "#home" : "/";
  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4">
      <div className="nav-glass flex items-center justify-between rounded-xl px-5 py-3 sm:px-8">
        <Link
          href={homeHref}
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
          <Link href={homeHref} className="nav-link">
            Home
          </Link>
          <span className="flex items-center">
            <Link href={`${base}#certificates`} className="nav-link">
              Certificates
            </Link>
            <span aria-hidden="true" className="px-px font-semibold text-muted-2">
              /
            </span>
            <Link href={`${base}#certifications`} className="nav-link">
              Certifications
            </Link>
          </span>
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
