export default function SectionTitle({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h2 className="text-3xl font-bold tracking-tight sm:text-[2rem]">
      {children}
    </h2>
  );
}
