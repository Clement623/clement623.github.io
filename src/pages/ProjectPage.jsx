import { useParams } from "react-router"
import { projects } from "../data/projects"
import ProjectHeader from "../components/ProjectHeader"
import ProjectFacts from "../components/ProjectFacts"
import ProjectSection from "../components/ProjectSection"
import Gallery from "../components/Gallery"
import ProjectNav from "../components/ProjectNav"
import NotFound from "./NotFound"
import styles from "./ProjectPage.module.css"

const projetsPhares = projects.filter((project) => project.featured)

// Une seule page pour tous les projets, à l'adresse /#/projets/:slug
function ProjectPage() {
    // useParams lit la partie variable de l'adresse : pour /projets/suivi-carburant,
    // slug vaut "suivi-carburant"
    const { slug } = useParams()

    // On cherche le projet correspondant dans le fichier de données
    const index = projetsPhares.findIndex((project) => project.slug === slug)

    // Aucun projet avec ce slug : on affiche la page 404
    if (index === -1) return <NotFound />

    const projet = projetsPhares[index]
    const { details = {} } = projet
    // Précédent et suivant : les voisins dans la liste (undefined au début et à la fin)
    const precedent = projetsPhares[index - 1]
    const suivant = projetsPhares[index + 1]

    return (
        <main>
            {/* key : si on passe d'un projet à l'autre, React repart d'une page neuve */}
            <article key={projet.slug} className={styles.page}>
                <ProjectHeader projet={projet} />

                <div className={styles.visuel}>
                    <img src={projet.image} alt={projet.imageAlt} className={styles.image} />
                </div>

                <div className={styles.corps}>
                    {projet.bref && <ProjectFacts bref={projet.bref} />}

                    <div className={styles.details}>
                        {details.contexte && (
                            <ProjectSection titre="Contexte">
                                <p>{details.contexte}</p>
                            </ProjectSection>
                        )}
                        {details.role && (
                            <ProjectSection titre="Mon rôle">
                                <p>{details.role}</p>
                            </ProjectSection>
                        )}
                        {details.demarche && (
                            <ProjectSection titre="Démarche et outils">
                                {details.demarche.map((paragraphe) => (
                                    <p key={paragraphe}>{paragraphe}</p>
                                ))}
                            </ProjectSection>
                        )}
                        {details.resultat && (
                            <ProjectSection titre="Résultat">
                                <p className={styles.resultat}>{details.resultat}</p>
                            </ProjectSection>
                        )}
                        {details.appris && (
                            <ProjectSection titre="Ce que j'ai appris">
                                <ul className={styles.appris}>
                                    {details.appris.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            </ProjectSection>
                        )}
                    </div>
                </div>

                <Gallery images={projet.gallery} />
                <ProjectNav precedent={precedent} suivant={suivant} />
            </article>
        </main>
    )
}

export default ProjectPage
