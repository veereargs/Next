import Link from "next/link";

// Server Component: runs on the server, can fetch directly
export const dynamic = "force-dynamic";

export default async function Products() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    if (!res.ok) throw new Error("Failed to load");
    const items = await res.json();

    return (
        <ul>
            {items.map((p) => (
                <li key={p.id}>
                    <Link href={`/products/${p.id}`}>{p.title}</Link>
                </li>
            ))}
        </ul>
    );
}