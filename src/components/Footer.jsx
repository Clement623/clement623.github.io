import { defilementDoux } from "../utils/defilement"
import styles from "./Footer.module.css"

function Footer() {
    // Avec HashRouter, un lien « #top » serait pris pour une adresse de page.
    // Remonter en haut est donc une action : un bouton qui fait défiler la page.
    function remonter() {
        window.scrollTo({ top: 0, behavior: defilementDoux() })
    }

    return (
        <footer className={styles.pied}>
            <p>© 2026 Clément Adrot · Site codé avec React et publié sur GitHub Pages</p>
            <button type="button" className={styles.haut} onClick={remonter}>
                Haut de page <span aria-hidden="true">↑</span>
            </button>
        </footer>
    )
}

export default Footer
