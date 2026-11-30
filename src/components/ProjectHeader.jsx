import { Link } from "react-router"
import styles from "./ProjectHeader.module.css"

// Le haut de la page projet : retour, type et année, titre, accroche, liens
function ProjectHeader({ projet }) {
    const { title, type, year, summary, links = {} } = projet

    return (
        <header className={styles.entete}>
            <Link to="/#projets" className={styles.retour}>
                <span aria-hidden="true">←</span> Tous les projets
            </Link>

            <p className={styles.badges}>
                {type && <span className={styles.type}>{type}</span>}
                {year && <span className={styles.annee}>{year}</span>}
            </p>

            <h1 className={styles.titre}>{title}</h1>
            <p className={styles.accroche}>{summary}</p>

            {/* Liens externes : ils s'ouvrent dans un nouvel onglet */}
            <div className={styles.liens}>
                {links.demo && (
                    <a href={links.demo} target="_blank" rel="noopener noreferrer" className={styles.principal}>
                        Voir la démo <span aria-hidden="true">↗</span>
                    </a>
                )}
                {links.code && (
                    <a href={links.code} target="_blank" rel="noopener noreferrer" className={styles.secondaire}>
                        <span aria-hidden="true">&lt;/&gt;</span> Voir le code
                    </a>
                )}
            </div>
        </header>
    )
}

export default ProjectHeader
