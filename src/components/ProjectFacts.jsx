import styles from "./ProjectFacts.module.css"

// L'encadré « En bref ». Une liste de définitions (dl) : un intitulé (dt), une valeur (dd).
// Une ligne ne s'affiche que si elle est remplie dans projects.js (ex. une durée qu'on ne connaît pas).
function ProjectFacts({ bref }) {
    return (
        <aside className={styles.bref} aria-labelledby="en-bref">
            <h2 id="en-bref" className={styles.titre}>En bref</h2>
            <dl className={styles.liste}>
                {bref.contexte && (
                    <div>
                        <dt>Contexte</dt>
                        <dd>{bref.contexte}</dd>
                    </div>
                )}
                {bref.role && (
                    <div>
                        <dt>Mon rôle</dt>
                        <dd>{bref.role}</dd>
                    </div>
                )}
                {bref.duree && (
                    <div>
                        <dt>Durée</dt>
                        <dd>{bref.duree}</dd>
                    </div>
                )}
                {bref.outils && (
                    <div>
                        <dt>Outils</dt>
                        <dd>{bref.outils}</dd>
                    </div>
                )}
            </dl>
        </aside>
    )
}

export default ProjectFacts
