import Image from "next/image";
type CardItem = {
  tag: string;
  title: string;
  description: string;
  href: string;
  preview: string;
  date: string;
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ArticleCard({
  item,
  glow,
  kind = "PDF",
  cta = "Read the guide →",
}: {
  item: CardItem;
  glow: number;
  kind?: string;
  cta?: string;
}) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      suppressHydrationWarning
      data-glow={glow % 5}
      className="card flex h-full flex-col overflow-hidden"
    >
      {/* preview of the document's first page */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-card-border bg-black/40">
        <Image
          src={item.preview}
          alt={`Preview of ${item.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          unoptimized={item.preview.endsWith(".svg")}
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-2 text-xs text-muted">
          <span className="rounded border border-card-border bg-black/50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-link">
            {item.tag} · {kind}
          </span>
          Tr0j4nW01F · {formatDate(item.date)}
        </p>
        <h3 className="mt-1 text-lg font-bold leading-snug">{item.title}</h3>
        <p className="mt-2 text-sm text-muted">{item.description}</p>
        <span className="mt-auto pt-4 text-sm font-medium text-link">
          {cta}
        </span>
      </div>
    </a>
  );
}
