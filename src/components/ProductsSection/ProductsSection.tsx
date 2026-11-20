import ProductsHeader from "../ProductsHeader/ProductsHeader";
import styles from "./ProductsSection.module.scss"

export default function ProductsSection() {
  return (
    <section className={styles.showcase}>
      <ProductsHeader />

      <ul className={styles.grid}>
        <li>
          {/* <ProductCard /> */}
        </li>
        {/* um <li> para cada produto, com map */}
      </ul>
    </section>
  );
}
