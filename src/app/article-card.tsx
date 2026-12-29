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
  compact = false,
}: {
  item: CardItem;
  glow: number;
  kind?: string;
  /** null hides the call-to-action line */
  cta?: string | null;
  /** shorter image and tighter text */
  compact?: boolean;
}) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      suppressHydrationWarning
      data-glow={glow % 5}
      className="card card-solid flex h-full flex-col overflow-hidden"
    >
      {/* preview image */}
      <div
        className={`card-media relative w-full overflow-hidden bg-[#10253d] ${
          compact ? "aspect-video" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={item.preview}
          alt={`Preview of ${item.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          unoptimized={item.preview.endsWith(".svg")}
          className="object-cover object-top"
        />
      </div>
      <div className={`flex flex-1 flex-col ${compact ? "p-4" : "p-5"}`}>
        <p className="flex items-center justify-between gap-2 text-xs text-[#b4c4d4]">
          <span className="rounded border border-card-border bg-white/5 px-1.5 py-0.5 font-mono text-[11px] font-bold text-link">
            {item.tag} · {kind}
          </span>
          <span className="shrink-0">{formatDate(item.date)}</span>
        </p>
        <h3
          className={`mt-1 font-bold leading-snug ${
            compact ? "line-clamp-2 text-base" : "text-lg"
          }`}
        >
          {item.title}
        </h3>
        <p
          className={`mt-1.5 text-sm text-[#d3dee9] ${
            compact ? "line-clamp-2" : ""
          }`}
        >
          {item.description}
        </p>
        {cta ? (
          <span className="mt-auto pt-4 text-sm font-medium text-link">
            {cta}
          </span>
        ) : null}
      </div>
    </a>
  );
}
