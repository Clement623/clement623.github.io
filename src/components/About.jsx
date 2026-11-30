import SkillGroup from "./SkillGroup"
import { useApparition } from "../hooks/useApparition"
import styles from "./About.module.css"

function About() {
    // Une apparition par colonne ; la colonne de droite arrive 150 ms après
    const [refGauche, apparitionGauche] = useApparition()
    const [refDroite, apparitionDroite] = useApparition()

    return (
        <section id="a-propos" className={styles.corps}>
            <div ref={refGauche} className={`${styles.gauche} ${apparitionGauche}`}>
                <h2>À propos</h2>
                <p>
                    Je suis en M1 MIAGE à l'Université Toulouse Capitole, après deux ans de
                    double licence Économie-MIASHS à la Toulouse School of Economics et une année de licence MIASHS parcours MIAGE.
                </p>
                <p>
                    Je développe surtout en Python, Java et en JavaScript, sur des projets de cours et des projets perso.
                    En parallèle de mes études, je travaille depuis 2023 au Cours des Halles en temps partiel.
                </p>
                <a href="/cv/CV-Clement-Adrot.pdf" download="CV_Adrot_Clement.pdf" className={styles.boutonCv}>
                    Télécharger mon CV (en PDF) <span aria-hidden="true">↓</span>
                </a>
            </div>
            <div ref={refDroite} className={`${styles.droite} ${apparitionDroite}`} style={{ "--delai": "150ms" }}>
                <h3>Compétences</h3>
                <ul className={styles.menu}>
                    <li>
                        <SkillGroup
                            title="Langages"
                            skills={["Python", "Java", "JavaScript", "HTML", "CSS", "SQL"]}
                            couleur="var(--aplat-lilas)"
                        />
                    </li>
                    <li>
                        <SkillGroup
                            title="Bibliothèques et outils"
                            skills={["React", "Vite", "Pygame", "MongoDB", "Git et GitHub", "Power BI", "Figma"]}
                            couleur="var(--aplat-menthe)"
                        />
                    </li>
                    <li>
                        <SkillGroup
                            title="Notions"
                            skills={["POO", "Algorithmique", "Bases de données"]}
                            couleur="var(--aplat-rose)"
                        />
                    </li>
                    <li>
                        <SkillGroup
                            title="En cours d'apprentissage"
                            skills={["TypeScript", "C#"]}
                            couleur="var(--aplat-citron)"
                        />
                    </li>
                </ul>
            </div>
        </section>
    )
}

export default About
