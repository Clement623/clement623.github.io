import { Link } from "react-router"
import { useApparition } from "../hooks/useApparition"
import styles from "./Hero.module.css"

function Hero() {
    // Le Hero est déjà à l'écran : il apparaît dès le chargement de la page,
    // le texte d'abord, puis la photo 150 ms après
    const [refTexte, apparitionTexte] = useApparition()
    const [refPhoto, apparitionPhoto] = useApparition()

    return (
        <section className={styles.corps}>
            <div ref={refTexte} className={`${styles.blocGauche} ${apparitionTexte}`}>
                <p className={styles.badge}>Développeur web</p>
                <h1>
                    Bonjour, je suis <span className={styles.nom}>Clément Adrot</span>
                </h1>
                <p className={styles.accroche}>Étudiant en M1 MIAGE à l'Université Toulouse Capitole, j'aime découvrir des technologies et faire des petits projets avec.</p>
                <ul className={styles.menu}>
                    <li>
                        <Link to="/#projets" className={styles.buttonProjet}>
                            Voir mes projets <span aria-hidden="true">→</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/#contact" className={styles.buttonContact}>Me contacter</Link>
                    </li>
                </ul>
            </div>
            <img
                src="/images/photo-profil.jpeg"
                alt="Portrait de Clément Adrot"
                ref={refPhoto}
                className={`${styles.pdp} ${apparitionPhoto}`}
                style={{ "--delai": "150ms" }}
            />
        </section>
    )
}

export default Hero
