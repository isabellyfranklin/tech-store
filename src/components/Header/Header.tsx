import styles from "./Header.module.scss";
import { Truck, Search, Heart, ShoppingBag } from "lucide-react";
import iconLogo from "../../assets/icons/icon-logo.svg";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <p className={styles.contentTopBar}>
          <Truck className={styles.iconTruck} size={14} color="#9A9AA8" />
          <span className={styles.desktopOnly}>
            Tecnologia original. Compra segura.
          </span>
          <span className={styles.desktopOnly}>•</span>
          <span className={styles.desktopOnly}>
            Frete grátis a partir de R$ 499 para todo o Brasil.
          </span>
          <span className={styles.mobileOnly}>
            Frete grátis a partir de R$ 499
          </span>
        </p>
      </div>

      <div className={styles.content}>
        <div className={styles.contentLogo}>
          <img className={styles.iconLogo} src={iconLogo} alt="Logo do site" />
          <h1 className={styles.textLogo}>Tech</h1>
        </div>

        <div className={styles.contentSearch}>
          <Search size={20} color="#9A9AA8" />
          <input
            type="text"
            className={styles.inputSearch}
            placeholder="Buscar produtos..."
          />
        </div>

        <div className={styles.icons}>
          <Heart size={23} color="#F5F5F7" />
          <ShoppingBag size={23} color="#F5F5F7" />
        </div>
      </div>
    </header>
  );
}
