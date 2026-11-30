import { useApparition } from "../hooks/useApparition"
import styles from "./Contact.module.css"

function Contact() {
    const [ref, classeApparition] = useApparition()

    return (
        <section id="contact">
            <div ref={ref} className={`${styles.bloc} ${classeApparition}`}>
                <h2>On en parle ?</h2>
                <p className={styles.texte}>Un stage, une alternance ou une question sur un projet&nbsp;? Écrivez-moi.</p>
                {/* <wbr /> : si l'adresse ne tient pas sur une ligne, elle se coupe après le @ */}
                <a href="mailto:adrot.clement@gmail.com" className={styles.email}>
                    adrot.clement@<wbr />gmail.com
                </a>
                <ul className={styles.liens}>
                    <li><a href="https://github.com/Clement623" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                    <li><a href="https://www.linkedin.com/in/cl%C3%A9ment-adrot-5013163a6/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                    <li><a href="/cv/CV-Clement-Adrot.pdf" target="_blank" rel="noopener noreferrer">Mon CV</a></li>
                </ul>
            </div>
        </section>
    )
}

export default Contact
