import Hero from "../components/Hero"
import ProjectGrid from "../components/ProjectGrid"
import OtherProjects from "../components/OtherProjects"
import About from "../components/About"
import Contact from "../components/Contact"

// La page d'accueil, à l'adresse /
function HomePage() {
    return (
        <main>
            <Hero />
            <ProjectGrid />
            <OtherProjects />
            <About />
            <Contact />
        </main>
    )
}

export default HomePage
