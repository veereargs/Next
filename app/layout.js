import Link from "next/link";

export const metadata = {
    title: "Next Shop",
    description: "Learning Next.js App Router",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <nav>
                    <Link href="/">Home</Link> | <Link href="/products">Products</Link>
                </nav>
                {children}
            </body>
        </html>
    );
}