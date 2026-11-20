import styles from "./ProductCard.module.scss";
import { Heart } from "lucide-react";

interface ProductCardProps {
  thumbnail: string;
  title: string;
  brand?: string;
  rating: number;
  price: number;
  discountPercentage: number;
  stock: number;
}

const DOLLAR = 5; 

export default function ProductCard( {thumbnail, title, brand, rating, price, discountPercentage, stock}:ProductCardProps ) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <span className={styles.discount}>-{discountPercentage}%</span>

        <button
          type="button"
          className={styles.favorite}
          aria-label="Adicionar aos favoritos"
        >
          <Heart size={16} />
        </button>

        <img
          className={styles.imagem}
          src={thumbnail}
          alt={title}
        />
      </div>

      <div className={styles.description}>
        <span className={styles.nameBrand}>{brand}</span>
        <h3 className={styles.nameProduct}>{title}</h3>
        <span className={styles.stars} aria-label="Avaliação 4.8 de 5">
          ★ {rating}
        </span>
      </div>

      <div className={styles.prices}>
        <s className={styles.oldPrice}>R$ 7.500,00</s>
        <strong className={styles.price}>R${DOLLAR * price}</strong>
        <p className={styles.descriptionPrice}>
          à vista no Pix • 5% já aplicado
        </p>
      </div>

      <p className={styles.stock}>Em estoque {stock}</p>

      <button type="button" className={styles.button}>
        Adicionar ao carrinho
      </button>
    </article>
  );
}