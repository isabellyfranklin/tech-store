import styles from "./Footer.module.scss";

import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import iconLogo from "../../assets/icons/icon-logo.svg";
import iconCheck from "../../assets/icons/icon-shield-check.svg";

const footerLinks = [
  {
    title: "Institucional",
    links: [
      { label: "Sobre nós", href: "#" },
      { label: "Privacidade", href: "#" },
      { label: "Termos de uso", href: "#" },
    ],
  },
  {
    title: "Precisa de ajuda?",
    links: [
      { label: "Fale conosco", href: "#" },
      { label: "Trocas e devoluções", href: "#" },
      { label: "Acompanhe seu pedido", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.navFooter}>
      <div className={styles.allFooter}>
        <div className={styles.footer}>
          <div className={styles.mainNav}>
            <div className={styles.brand}>
              <img
                className={styles.iconLogo}
                src={iconLogo}
                alt="Logo do site"
              />
              <h4 className={styles.textLogo}>Tech</h4>
            </div>

            <p className={styles.text}>
              Tecnologia que aproxima você do próximo passo. Produtos originais,
              escolhas inteligentes.
            </p>

            <ul className={styles.social}>
              <li>
                <FaInstagram size={20} color="#F5F5F7" />
              </li>
              <li>
                <FaYoutube size={20} color="#F5F5F7" />
              </li>
              <li>
                <FaFacebook size={20} color="#F5F5F7" />
              </li>
            </ul>
          </div>

          {footerLinks.map((group) => (
            <nav
              key={group.title}
              className={styles.linkGroup}
              aria-label={group.title}
            >
              <h3 className={styles.linkTitle}>{group.title}</h3>

              <ul className={styles.linkList}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={styles.link}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav className={styles.payments}>
            <h3 className={styles.paymentsTitle}>Pague do seu jeito</h3>
            <ul className={styles.listPayments}>
              <li>
                <a className={styles.linkPayments} href="#">
                  Pix
                </a>
              </li>
              <li>
                <a className={styles.linkPayments} href="#">
                  VISA
                </a>
              </li>
              <li>
                <a className={styles.linkPayments} href="#">
                  Mastercard
                </a>
              </li>
            </ul>
            <p className={styles.safeTitle}>
              <img src={iconCheck} alt="icone de check" />
              Compra 100% segura
            </p>
          </nav>
        </div>

        <nav className={styles.footerNav}>
          <p>© 2026 tech. Todos os direitos reservados.</p>
          <p>Preços e disponibilidade sujeitos a alteração.</p>
        </nav>
      </div>
    </footer>
  );
}
