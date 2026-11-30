import ProjectCard from "./ProjectCard"
import { projects } from "../data/projects"
import styles from "./ProjectGrid.module.css"

function ProjectGrid() {
    return (
        <section id="projets">
            <h2>Mes projets</h2>
            <p className={styles.intro}>phrase d'accroche</p>
            <ul className={styles.grille}>
                {projects.map((project) => (
                    <li key={project.slug}>
                        <ProjectCard {...project} />
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default ProjectGrid
