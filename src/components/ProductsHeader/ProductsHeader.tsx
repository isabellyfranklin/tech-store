import styles from "./ProductsHeader.module.scss";
import {
  Smartphone,
  Laptop,
  Table,
  Headphones,
  LayoutGrid
} from "lucide-react";

const products = [
  { icon: LayoutGrid, name: "Todos", isActive: true },
  { icon: Smartphone, name: "Smartphone", isActive: false },
  { icon: Laptop, name: "Notebook", isActive: false },
  { icon: Table, name: "Tablets", isActive: false },
  { icon: Headphones, name: "Acessórios", isActive: false },
];

export default function ProductsHeader() {
  return (
    <header className={styles.mainHeader}>
      <div className={styles.container}>
        <div className={styles.mainTitles}>
          <h2>Seu próximo favorito está aqui.</h2>
          <p>Uma seleção de tecnologia para ir além.</p>
        </div>
        <span className={styles.release}>Conheça os lançamentos ↗</span>
      </div>

      <ul className={styles.listProducts}>
        {products.map((product) => (
          <li
            className={`${styles.listFilters} ${product.isActive ? styles.active : ""}`}
            key={product.name}
          >
            <span>
              {" "}
              <product.icon size={16} />{" "}
            </span>
            {product.name}
          </li>
        ))}
      </ul>

      <div className={styles.totalProducts}>
        <span className={styles.products}>24 produtos</span>

        <div className={styles.sort}>
          <label htmlFor="sort">Ordenar por:</label>
          <select id="sort">
            <option value="relevance">Mais relevantes</option>
            <option value="price-asc">Menor preço</option>
            <option value="price-desc">Maior preço</option>
            <option value="rating">Melhor avaliação</option>
          </select>
        </div>
      </div>
    </header>
  );
}
