import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-bold">Product Inventory Dashboard</h1>
      <p className="mt-3 text-gray-600">
        Manage and explore your product inventory.
      </p>
      <nav className="mt-6 flex gap-4">
        <Link className="text-blue-600 underline" href="/products">Products</Link>
        <Link className="text-blue-600 underline" href="/about">About</Link>
      </nav>
    </main>
  );
}
