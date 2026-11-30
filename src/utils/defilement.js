// Le type de défilement à utiliser : doux ("smooth"), sauf si le visiteur a demandé
// moins d'animations dans les réglages de son appareil (alors immédiat : "auto").
export function defilementDoux() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
}
