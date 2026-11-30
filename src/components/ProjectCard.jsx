import { Link } from "react-router"
import { useApparition } from "../hooks/useApparition"
import styles from "./ProjectCard.module.css"

function ProjectCard({ slug, image, imageAlt, title, summary, tags, delai = 0 }) {
    // Apparition au défilement ; delai décale les cartes les unes après les autres
    const [ref, classeApparition] = useApparition()

    return (
        <article
            ref={ref}
            className={`${styles.card} ${classeApparition}`}
            style={{ "--delai": `${delai}ms` }}
        >
            <div className={styles.visuel}>
                <img src={image} alt={imageAlt} className={styles.imgCard} />
            </div>
            <h3>
                {/* Le lien est sur le titre ; le CSS l'étend à toute la carte */}
                <Link to={`/projets/${slug}`} className={styles.lien}>{title}</Link>
            </h3>
            <p className={styles.summary}>{summary}</p>
            <div className={styles.bas}>
                <ul className={styles.tag}>
                    {tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                    ))}
                </ul>
                <span className={styles.fleche} aria-hidden="true">→</span>
            </div>
        </article>
    )
}

export default ProjectCard
