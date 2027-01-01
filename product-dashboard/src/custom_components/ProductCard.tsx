import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";
type ProductCardProps = { product: Product };
export default function ProductCard({product}:ProductCardProps) {
 return <article className={styles.card}>
  <div className={styles.heading}><h2 className={styles.name}>{product.name}</h2><span className={`${styles.status} ${product.isActive?styles.active:styles.inactive}`}>{product.isActive?"Active":"Inactive"}</span></div>
  <p className={styles.category}>Category: {product.category}</p>
  <p className={styles.description}>{product.description ?? "No description"}</p>
  <div className={styles.details}><p><strong>Price:</strong> ${product.price.toFixed(2)}</p><p><strong>Stock:</strong> {product.stock}</p></div>
  <Link className={styles.link} href={`/products/${product.id}`}>View details</Link>
 </article>;
}
