import { Routes, Route } from "react-router"
import GestionDefilement from "./components/GestionDefilement"
import Header from "./components/Header"
import Footer from "./components/Footer"
import HomePage from "./pages/HomePage"
import ProjectPage from "./pages/ProjectPage"
import NotFound from "./pages/NotFound"

function App() {
  return (
    <>
      <GestionDefilement />
      <Header />
      {/* Le routeur affiche la page qui correspond à l'adresse */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projets/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
