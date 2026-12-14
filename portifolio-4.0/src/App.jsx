import { domAnimation, LazyMotion } from 'motion/react'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import { MayckonContext } from './context/MayckonContext'
import { HERO_DATA } from './data/MayckonData'

// Páginas e Seções
import Hero from './pages/Hero/Hero'
import ProjectDetail from './pages/ProjectDetail/ProjectDetail'
import Services from './components/sections/Services/Services'
import About from './components/sections/About/About'
import Projects from './components/sections/Projects/Projects'
import Testimonials from './components/sections/Testimonials/Testimonials'
import FAQ from './components/sections/FAQ/FAQ'
import Contact from './components/sections/Contact/Contact'
import Footer from './components/sections/Footer/Footer'
import PrivacyPolicy from './components/sections/PrivacyPolicy/PrivacyPolicy'
import TermsOfUse from './components/sections/TermsOfUse/TermsOfUse'

// Layout padrão para compartilhar elementos persistentes (ex: Footer)
function RootLayout() {
  return (
    <>
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

// O router deve ser declarado FORA do componente App
const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', Component: Hero },
      { path: '/servicos', Component: Services },
      { path: '/sobre', Component: About },
      { path: '/projetos', Component: Projects },
      { path: '/projeto/:slug', Component: ProjectDetail },
      { path: '/feedbacks', Component: Testimonials },
      { path: '/faq', Component: FAQ },
      { path: '/contato', Component: Contact },
      { path: '/termos-de-uso', Component: TermsOfUse },
      { path: '/politica-de-privacidade', Component: PrivacyPolicy },
    ],
  },
])

export function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MayckonContext.Provider value={HERO_DATA}>
        <RouterProvider router={router} />
      </MayckonContext.Provider>
    </LazyMotion>
  )
}

export default App