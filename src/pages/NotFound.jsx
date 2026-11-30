import { Link } from "react-router"
import styles from "./NotFound.module.css"

// La page 404 : pour toute adresse inconnue, et pour un projet qui n'existe pas
function NotFound() {
    return (
        <main>
            <section className={styles.erreur}>
                {/* Le grand « 404 » dessiné : purement décoratif, caché aux lecteurs d'écran */}
                <p className={styles.chiffres} aria-hidden="true">
                    4<span className={styles.zero}></span>4
                </p>
                <p className={styles.badge}>Erreur 404</p>
                <h1 className={styles.titre}>Cette page s'est perdue en route</h1>
                <p className={styles.texte}>L'adresse est peut-être mal tapée, ou la page a changé de place.</p>
                <div className={styles.boutons}>
                    <Link to="/" className={styles.principal}>Retour à l'accueil</Link>
                    <Link to="/#projets" className={styles.secondaire}>Voir mes projets</Link>
                </div>
            </section>
        </main>
    )
}

export default NotFound
