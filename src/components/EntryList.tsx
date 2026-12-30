import Link from "next/link";

type Item = { slug: string; title: string; summary: string; kicker?: string };

export function EntryList({ items, base, level = 2 }: { items: Item[]; base: string; level?: 2 | 3 }) {
  const Title = level === 2 ? "h2" : "h3";
  return (
    <div className={items.length > 3 ? "grid-3" : "grid-2"}>
      {items.map((item, index) => (
        <Link className="card" href={`${base}/${item.slug}`} key={item.slug}>
          <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
          {item.kicker ? <span className="card-kicker">{item.kicker}</span> : null}
          <Title className="card-title">{item.title}</Title>
          <p>{item.summary}</p>
          <span className="more">Read »</span>
        </Link>
      ))}
    </div>
  );
}
