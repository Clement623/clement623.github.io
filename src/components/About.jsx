import SkillGroup from "./SkillGroup"
import styles from "./About.module.css"

function About() {
    return (
        <section id="a-propos" className={styles.corps}>
            <div className={styles.gauche}>
                <h2>À propos</h2>
                <p>Présentation en quelques lignes</p>
                <a href="/cv/CV-Clement-Adrot.pdf" download="CV_Adrot_Clement.pdf" className={styles.boutonCv}>
                    Télécharger mon CV (en PDF) <span aria-hidden="true">↓</span>
                </a>
            </div>
            <div className={styles.droite}>
                <h3>Compétences</h3>
                <ul className={styles.menu}>
                    <li>
                        <SkillGroup
                            title="Langages"
                            skills={["HTML", "CSS", "JavaScript"]}
                            couleur="var(--aplat-lilas)"
                        />
                    </li>
                    <li>
                        <SkillGroup
                            title="Bibliothèques et outils"
                            skills={["React", "Vite", "Git et GitHub", "Figma"]}
                            couleur="var(--aplat-menthe)"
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
