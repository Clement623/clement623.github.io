import styles from "./Footer.module.css"

function Footer() {
    return (
        <footer className={styles.pied}>
            <p>© 2026 Clément Adrot · Site codé avec React et publié sur GitHub Pages</p>
            <a href="#top" className={styles.haut}>
                Haut de page <span aria-hidden="true">↑</span>
            </a>
        </footer>
    )
}

export default Footer
