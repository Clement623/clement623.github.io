import { useState } from "react"
import ProjectCard from "./ProjectCard"
import ProjectFilters from "./ProjectFilters"
import { projects } from "../data/projects"
import styles from "./ProjectGrid.module.css"

// La grille ne montre que les projets phares (featured: true)
const projetsPhares = projects.filter((project) => project.featured)

// La liste des filtres est calculée à partir des mots-clés des projets phares :
// un nouveau mot-clé dans projects.js ajoute tout seul son bouton de filtre.
// - flatMap rassemble les mots-clés de tous les projets dans un seul tableau ;
// - new Set retire les doublons ;
// - sort les range par ordre alphabétique.
const TOUS = "Tous"
const motsCles = [...new Set(projetsPhares.flatMap((project) => project.tags))]
    .sort((a, b) => a.localeCompare(b, "fr"))
const filtres = [TOUS, ...motsCles]

function ProjectGrid() {
    // L'état : le filtre choisi par le visiteur. Au départ, tous les projets.
    const [filtreActif, setFiltreActif] = useState(TOUS)

    // L'état dérivé : la liste affichée se calcule à partir du filtre, à chaque affichage.
    // On ne la range pas dans un second useState : elle serait en double, et pourrait se désynchroniser.
    const projetsAffiches = filtreActif === TOUS
        ? projetsPhares
        : projetsPhares.filter((project) => project.tags.includes(filtreActif))

    return (
        <section id="projets">
            <h2>Mes projets</h2>
            <p className={styles.intro}>Des projets perso et des projets de cours.</p>

            <ProjectFilters filtres={filtres} filtreActif={filtreActif} onChange={setFiltreActif} />

            {/* aria-live : un lecteur d'écran annonce le nouveau nombre quand on change de filtre */}
            <p className={styles.compteur} aria-live="polite">
                {projetsAffiches.length} projet{projetsAffiches.length > 1 ? "s" : ""}
            </p>

            <ul className={styles.grille}>
                {/* index : la position de la carte, pour décaler son apparition de 100 ms par carte */}
                {projetsAffiches.map((project, index) => (
                    <li key={project.slug}>
                        <ProjectCard {...project} delai={index * 100} />
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default ProjectGrid
