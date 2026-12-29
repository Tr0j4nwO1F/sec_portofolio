import Image from "next/image";
import Link from "next/link";

type Page = "home" | "writeups" | "articles";

export default function SiteNav({ page }: { page: Page }) {
  // On the home page the section links are in-page anchors; elsewhere they
  // go back to the home page first.
  const base = page === "home" ? "" : "/";
  const homeHref = page === "home" ? "#home" : "/";
  return (
    <header className="sticky top-2 z-50 mx-auto w-full max-w-6xl px-3 sm:top-4 sm:px-4">
      <div className="nav-glass flex items-center justify-between gap-3 rounded-xl px-3 py-2 sm:px-8 sm:py-3">
        <Link
          href={homeHref}
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src="/profile.jpeg"
            alt="Tr0j4nW01F"
            width={44}
            height={44}
            className="h-8 w-8 rounded-full min-[360px]:h-9 min-[360px]:w-9 ring-1 ring-link/40 sm:h-11 sm:w-11"
          />
          <span className="hidden text-xs font-medium tracking-wide text-muted lg:block">
            Software Engineer | Security Researcher | SEC1 | CJCA
          </span>
        </Link>
        <nav className="flex items-center gap-1.5 whitespace-nowrap text-[11px] min-[360px]:gap-2 min-[360px]:text-xs min-[400px]:gap-2.5 min-[400px]:text-[13px] sm:gap-3">
          <Link href={homeHref} className="nav-link hidden sm:inline">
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
            href="/articles"
            className="nav-link"
            aria-current={page === "articles" ? "page" : undefined}
          >
            Articles
          </Link>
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
