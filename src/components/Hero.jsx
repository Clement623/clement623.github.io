import styles from "./Hero.module.css"

function Hero() {
    return (
        <section className={styles.corps}>
            <div className={styles.blocGauche}>
                <p className={styles.badge}>Développeur web</p>
                <h1>
                    Bonjour, je suis <span className={styles.nom}>Clément Adrot</span>
                </h1>
                <p className={styles.accroche}>phrase d'accroche</p>
                <ul className={styles.menu}>
                    <li>
                        <a href="#projets" className={styles.buttonProjet}>
                            Voir mes projets <span aria-hidden="true">→</span>
                        </a>
                    </li>
                    <li>
                        <a href="#contact" className={styles.buttonContact}>Me contacter</a>
                    </li>
                </ul>
            </div>
            <img src="/images/photo-profil.jpeg" alt="Portrait de Clément Adrot" className={styles.pdp} />
        </section>
    )
}

export default Hero
