import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";
export default function ProductsPage(){return <main className="mx-auto max-w-5xl p-8"><h1 className="mb-6 text-2xl font-bold">Products</h1><section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map(product=><ProductCard key={product.id} product={product}/>)}</section></main>;}
