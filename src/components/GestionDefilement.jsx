import { useEffect, useRef } from "react"
import { useLocation } from "react-router"
import { defilementDoux } from "../utils/defilement"

// Ce composant n'affiche rien : il gère le défilement à chaque changement d'adresse.
// Avec HashRouter, le « # » de l'adresse sert déjà au routage : les liens vers une
// section (/#projets) ne font plus défiler la page tout seuls. On s'en charge ici.
// - adresse avec une ancre (#/#projets) : on fait défiler jusqu'à la section ;
// - nouvelle page sans ancre : on remonte tout en haut.
function GestionDefilement() {
    const { pathname, hash, key } = useLocation()
    const pageAffichee = useRef(pathname)

    useEffect(() => {
        const changementDePage = pageAffichee.current !== pathname
        pageAffichee.current = pathname
        // Au tout premier chargement, React Router donne la clé « default »
        const premierChargement = key === "default"
        const cible = hash ? document.getElementById(hash.slice(1)) : null

        if (cible) {
            // Défilement doux sur la même page, immédiat si on arrive d'une autre page
            cible.scrollIntoView({ behavior: changementDePage ? "auto" : defilementDoux() })
            if (!premierChargement) donnerLeFocus(cible)
        } else if (!premierChargement) {
            window.scrollTo(0, 0)
            // Le focus va sur le titre de la nouvelle page : un lecteur d'écran l'annonce,
            // et la navigation au clavier repart du haut de la page
            const titre = document.querySelector("main h1")
            if (titre) donnerLeFocus(titre)
        }
    }, [pathname, hash, key])

    return null
}

// Place le focus sur un élément qui n'en reçoit pas d'habitude (section, titre)
function donnerLeFocus(element) {
    element.setAttribute("tabindex", "-1")
    element.focus({ preventScroll: true })
}

export default GestionDefilement
