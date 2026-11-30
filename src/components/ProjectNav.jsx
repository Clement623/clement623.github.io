import { Link } from "react-router"
import styles from "./ProjectNav.module.css"

// « Projet précédent / Projet suivant », calculés par ProjectPage
// à partir de l'ordre des projets dans le fichier de données.
function ProjectNav({ precedent, suivant }) {
    if (!precedent && !suivant) return null

    return (
        <nav className={styles.nav} aria-label="Projets précédent et suivant">
            {precedent && (
                <Link to={`/projets/${precedent.slug}`} className={`${styles.lien} ${styles.precedent}`}>
                    <span className={styles.etiquette}>
                        <span aria-hidden="true">←</span> Projet précédent
                    </span>
                    <span className={styles.nom}>{precedent.title}</span>
                </Link>
            )}
            {suivant && (
                <Link to={`/projets/${suivant.slug}`} className={`${styles.lien} ${styles.suivant}`}>
                    <span className={styles.etiquette}>
                        Projet suivant <span aria-hidden="true">→</span>
                    </span>
                    <span className={styles.nom}>{suivant.title}</span>
                </Link>
            )}
        </nav>
    )
}

export default ProjectNav
