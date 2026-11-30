import { useEffect, useRef, useState } from "react"
import styles from "./useApparition.module.css"

// Un « hook » maison : une fonction qui regroupe de l'état et un effet,
// réutilisable dans n'importe quel composant.
//
// Utilisation :
//   const [ref, classeApparition] = useApparition()
//   <div ref={ref} className={classeApparition}>…</div>
//
// L'élément reste invisible tant qu'il n'est pas à l'écran, puis apparaît
// en glissant légèrement vers le haut, une seule fois.
export function useApparition() {
    // useRef donne accès au vrai élément HTML, une fois affiché
    const ref = useRef(null)
    const [visible, setVisible] = useState(false)

    // useEffect sert à se synchroniser avec le navigateur, en dehors de React.
    // Ici : demander au navigateur de nous prévenir quand l'élément entre à l'écran.
    useEffect(() => {
        const element = ref.current
        if (!element) return

        const observateur = new IntersectionObserver(
            ([entree]) => {
                if (entree.isIntersecting) {
                    setVisible(true)
                    observateur.disconnect()    // une seule apparition, ensuite on arrête d'observer
                }
            },
            { threshold: 0.15 }                 // dès que 15 % de l'élément est visible
        )
        observateur.observe(element)

        // Nettoyage : si le composant disparaît, on arrête d'observer
        return () => observateur.disconnect()
    }, [])  // [] : l'effet ne s'exécute qu'une fois, au premier affichage

    return [ref, visible ? styles.visible : styles.cache]
}
