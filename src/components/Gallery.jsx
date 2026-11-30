import styles from "./Gallery.module.css"

// La galerie : une image et sa légende par capture
function Gallery({ images }) {
    if (!images || images.length === 0) return null

    return (
        <section className={styles.galerie} aria-labelledby="galerie">
            <h2 id="galerie" className={styles.titre}>Galerie</h2>
            <ul className={styles.grille}>
                {images.map((image) => (
                    <li key={image.image}>
                        <figure className={styles.figure}>
                            <div className={styles.tuile}>
                                {/* loading="lazy" : l'image ne se charge que lorsqu'on approche de la galerie */}
                                <img
                                    src={image.image}
                                    alt={image.alt}
                                    loading="lazy"
                                    className={`${styles.image} ${image.format === "paysage" ? styles.paysage : ""}`}
                                />
                            </div>
                            <figcaption className={styles.legende}>{image.legende}</figcaption>
                        </figure>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Gallery
