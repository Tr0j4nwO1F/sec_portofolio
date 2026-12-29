type CardItem = {
  tag: string;
  title: string;
  description: string;
  href: string;
};

export default function WriteupCard({
  item,
  glow,
}: {
  item: CardItem;
  glow: number;
}) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      suppressHydrationWarning
      data-glow={glow % 5}
      className="card flex h-full items-center gap-3 p-4 sm:gap-4 sm:p-5"
    >
      <span className="flex h-10 w-10 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-lg border border-card-border bg-black/60 font-mono text-xs font-bold text-link">
        {item.tag}
      </span>
      <div className="min-w-0 break-words">
        <p className="text-xs text-muted">Tr0j4nW01F</p>
        <h3 className="mt-0.5 text-lg font-bold leading-snug">{item.title}</h3>
        <p className="mt-2 text-sm text-muted">{item.description}</p>
      </div>
    </a>
  );
}
