import { useState } from "react"
import { Link, useLocation } from "react-router"
import styles from "./Header.module.css"

function Header() {
    // L'état : le menu mobile est-il ouvert ? Au départ, non.
    const [menuOuvert, setMenuOuvert] = useState(false)

    // Après un clic sur un lien, on referme le menu (sinon il reste ouvert sur mobile)
    function fermerMenu() {
        setMenuOuvert(false)
    }

    // Sur une page projet, la rubrique « Projets » est mise en avant
    const { pathname } = useLocation()
    const surPageProjet = pathname.startsWith("/projets/")

    return (
        <header className={styles.head}>
            {/* Le nom ramène à l'accueil, depuis n'importe quelle page */}
            <Link to="/" className={styles.nom} onClick={fermerMenu}>
                <span className={styles.logo} aria-hidden="true">CA</span>
                Clément Adrot
            </Link>

            {/* Bouton burger : visible sur mobile seulement (voir le CSS).
                aria-expanded indique aux lecteurs d'écran si le menu est ouvert. */}
            <button
                type="button"
                className={styles.burger}
                aria-expanded={menuOuvert}
                aria-controls="menu-principal"
                onClick={() => setMenuOuvert(!menuOuvert)}
            >
                <span aria-hidden="true">{menuOuvert ? "✕" : "☰"}</span>
                Menu
            </button>

            {/* La classe « ouvert » n'est ajoutée que lorsque le menu est ouvert */}
            <nav id="menu-principal" className={menuOuvert ? styles.ouvert : undefined}>
                <ul className={styles.menu}>
                    {/* Link : un lien du routeur, qui change de page sans recharger le site.
                        « /#projets » = la page d'accueil, puis la section projets. */}
                    <li>
                        <Link to="/#projets" onClick={fermerMenu} className={surPageProjet ? styles.actif : undefined}>
                            Projets
                        </Link>
                    </li>
                    <li><Link to="/#a-propos" onClick={fermerMenu}>À propos</Link></li>
                    <li><Link to="/#contact" onClick={fermerMenu}>Contact</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header
