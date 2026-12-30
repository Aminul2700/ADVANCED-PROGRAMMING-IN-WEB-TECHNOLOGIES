import Link from "next/link";

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-2xl font-bold">Products</h1>
      <p className="mt-3">Product list will be added in Lab 01, Task 2 and Task 3.</p>
      <Link className="mt-4 inline-block text-blue-600 underline" href="/">Back to home</Link>
    </main>
  );
}
