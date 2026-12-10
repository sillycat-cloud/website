import { Analytics } from '@vercel/analytics/react'
import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import { Footer } from './components/FooterBits'
import ScrollManager from './components/ScrollManager'
import UnavailableLangPopup from './components/UnavailableLangPopup'
import HomePage from './pages/HomePage'
import HowItWorksPage from './pages/HowItWorksPage'
import AboutPage from './pages/AboutPage'
import PrivacyPage from './pages/PrivacyPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <div className="sc-page" id="top">
      <ScrollManager />
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <UnavailableLangPopup />
      <Analytics />
    </div>
  )
}

export default App
