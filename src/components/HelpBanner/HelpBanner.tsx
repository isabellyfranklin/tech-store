import styles from "./HelpBanner.module.scss"
import { MessagesSquare } from "lucide-react";

export default function HelpBanner(){
    return(
        <aside className={styles.helpBanner}>
            <MessagesSquare size={28} color="#7C5CFF" />
            <div className={styles.titles}>
                <h2 className={styles.mainTitle}>Na dúvida sobre o seu próximo upgrade?</h2>
                <p className={styles.footerTitle}>Nosso time ajuda você a escolher a tecnologia certa.</p>
            </div>
           <a href="#" className={styles.link}>Converse com um especialista ↗</a>
        </aside>
    )
}