import styles from "./ProjectSection.module.css"

// Une rubrique de la page projet (Contexte, Mon rôle…) : un titre et son contenu.
// children = tout ce qu'on écrit entre <ProjectSection> et </ProjectSection>.
function ProjectSection({ titre, children }) {
    return (
        <section className={styles.rubrique}>
            <h2 className={styles.titre}>{titre}</h2>
            {children}
        </section>
    )
}

export default ProjectSection
