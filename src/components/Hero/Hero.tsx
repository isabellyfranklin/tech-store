import styles from "./Hero.module.scss";
import iconArrow from "../../assets/icons/icon-arrow.svg";
import { Truck, ShieldCheck, CreditCard } from "lucide-react";

import phone from "../../assets/images/Smartphones.png";

const benefits = [
  {
    icon: Truck,
    title: "Frete grátis",
    description: "Em compras acima de R$ 499",
  },
  {
    icon: ShieldCheck,
    title: "Garantia de verdade",
    description: "Produtos originais com nota fiscal",
  },
  {
    icon: CreditCard,
    title: "Até 10x sem juros",
    description: "Mais liberdade para escolher",
  },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      
      <div className={styles.content}>
        <div className={styles.titles}>
          <span className={styles.topTitle}>Seu próximo upgrade</span>

          <h1 className={styles.mainTitle}>
            Mais potência. <br />
            Novas <br/>
            possibilidades.
            </h1>

          <p className={styles.bottomTitle}>
            Smartphones que acompanham o seu ritmo. Encontre seu próximo 
            favorito com até 20% OFF.
          </p>

          <button className={styles.button}>
            <img className={styles.icon} src={iconArrow} alt="" />
            Ver ofertas
          </button>

          <p className={styles.footerTitle}>
            Ofertas até 30/11 ou enquanto durarem os estoques.
          </p>
        </div>

        <figure className={styles.heroImage}>
          <img
            className={styles.iphoneImg}
            src={phone}
            alt="iPhone 15 preto, frente e verso"
          />
          <figcaption className={styles.badge}>
            <span className={styles.onlyWhite}>Até</span>20% OFF
          </figcaption>
        </figure>
      </div>

      <ul className={styles.benefitsBar}>
        {benefits.map((benefit) => (
            <li key={benefit.title} className={styles.listBenefits}>
              <benefit.icon size={22} color="#7C5CFF" />

              <div className={styles.title}>
                <strong className={styles.titleBenefit}>{benefit.title}</strong>
                <p className={styles.descriptionBenefit}>{benefit.description}</p>
              </div>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
