export function Announcement({
  label,
  categories,
}: {
  label: string;
  categories: { href: string; label: string; status: string }[];
}) {
  if (categories.length === 0) return null;

  return (
    <nav
      aria-label={label}
      className="mb-2 grid justify-items-center gap-1 text-center"
    >
      <p className="text-sm font-semibold">{label}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <a
            key={category.href}
            href={category.href}
            className="rounded-md bg-muted px-3 py-2 text-sm hover:underline"
          >
            {category.label} · {category.status}
          </a>
        ))}
      </div>
    </nav>
  );
}
