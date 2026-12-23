import { notFound } from "next/navigation";

export default async function Product({ params }) {
    const { id } = await params; // params is a Promise
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!res.ok) notFound();
    const item = await res.json();

    return (
        <article>
            <h1>{item.title}</h1>
            <p>{item.body}</p>
        </article>
    );
}