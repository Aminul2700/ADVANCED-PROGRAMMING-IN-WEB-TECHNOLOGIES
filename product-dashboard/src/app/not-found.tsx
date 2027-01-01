import Link from "next/link";
export default function NotFound(){return <main className="mx-auto max-w-4xl p-8"><h1 className="text-3xl font-bold">404 - Product Not Found</h1><p className="mt-3">Sorry, the requested page or product does not exist.</p><Link className="mt-4 inline-block text-blue-600 underline" href="/products">Back to products</Link></main>;}
