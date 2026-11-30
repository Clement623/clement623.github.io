import styles from "./ProjectFilters.module.css"

// Les boutons de filtre. Ce composant ne garde aucun état lui-même :
// il reçoit le filtre actif de son parent (ProjectGrid), et le prévient
// d'un clic en appelant la fonction onChange qu'il a reçue en prop.
function ProjectFilters({ filtres, filtreActif, onChange }) {
    return (
        <div className={styles.filtres} role="group" aria-label="Filtrer les projets par technologie">
            {filtres.map((filtre) => (
                <button
                    key={filtre}
                    type="button"
                    className={styles.filtre}
                    aria-pressed={filtre === filtreActif}
                    onClick={() => onChange(filtre)}
                >
                    {filtre}
                </button>
            ))}
        </div>
    )
}

export default ProjectFilters
