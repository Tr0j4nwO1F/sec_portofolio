import Image from "next/image";

type CardItem = {
  tag: string;
  title: string;
  description: string;
  href: string;
  preview: string;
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
      className="card flex h-full items-center gap-3 p-4 sm:gap-5 sm:p-5"
    >
      {/* Thumbnail: absolutely filled, so it never changes the card height.
          On sm+ it stretches to the full height of the text block. */}
      <span className="relative aspect-video w-28 shrink-0 self-center overflow-hidden rounded-lg border border-card-border bg-black/60 sm:aspect-auto sm:w-48 sm:self-stretch">
        <Image
          src={item.preview}
          alt=""
          fill
          sizes="(min-width: 640px) 192px, 112px"
          unoptimized={item.preview.endsWith(".svg")}
          className="object-cover"
        />
      </span>
      <div className="min-w-0 break-words">
        <p className="text-xs text-muted">Tr0j4nW01F</p>
        <h3 className="mt-0.5 text-lg font-bold leading-snug">{item.title}</h3>
        <p className="mt-2 text-sm text-muted">{item.description}</p>
      </div>
    </a>
  );
}
