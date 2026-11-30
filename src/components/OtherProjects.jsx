import { projects } from "../data/projects"
import styles from "./OtherProjects.module.css"

// Les projets qui ne sont pas des projets phares (featured: false) : une ligne chacun.
const autresProjets = projects.filter((project) => !project.featured)

function OtherProjects() {
    // S'il n'y en a aucun, la section n'est pas affichée du tout
    if (autresProjets.length === 0) return null

    return (
        <section aria-labelledby="autres-projets">
            <h2 id="autres-projets" className={styles.titre}>Autres projets</h2>
            <ul className={styles.liste}>
                {autresProjets.map((project) => (
                    <li key={project.slug} className={styles.ligne}>
                        <div>
                            <h3 className={styles.nom}>
                                {project.title} <span className={styles.annee}>{project.year}</span>
                            </h3>
                            <p className={styles.resume}>{project.summary}</p>
                        </div>
                        {project.links?.code && (
                            <a href={project.links.code} target="_blank" rel="noopener noreferrer" className={styles.lien}>
                                Voir le code <span aria-hidden="true">↗</span>
                            </a>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default OtherProjects
