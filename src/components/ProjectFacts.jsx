import styles from "./ProjectFacts.module.css"

// L'encadré « En bref ». Une liste de définitions (dl) : un intitulé (dt), une valeur (dd).
function ProjectFacts({ bref }) {
    return (
        <aside className={styles.bref} aria-labelledby="en-bref">
            <h2 id="en-bref" className={styles.titre}>En bref</h2>
            <dl className={styles.liste}>
                <div>
                    <dt>Contexte</dt>
                    <dd>{bref.contexte}</dd>
                </div>
                <div>
                    <dt>Mon rôle</dt>
                    <dd>{bref.role}</dd>
                </div>
                <div>
                    <dt>Durée</dt>
                    <dd>{bref.duree}</dd>
                </div>
                <div>
                    <dt>Outils</dt>
                    <dd>{bref.outils}</dd>
                </div>
            </dl>
        </aside>
    )
}

export default ProjectFacts
