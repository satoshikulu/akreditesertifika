import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Topbar from './components/Topbar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Dogrulama from './pages/Dogrulama'
import SertifikaDetay from './pages/SertifikaDetay'
import EbubekirMYK from './pages/EbubekirMYK'
import CigdemKocCV from './pages/CigdemKocCV'
import FevziYildiz from './pages/FevziYildiz'

/** Rota veya hash değiştiğinde ilgili bölüme kaydırır, hash yoksa sayfa başına döner. */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Topbar />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sertifika/:slug" element={<SertifikaDetay />} />
          <Route path="/dogrulama" element={<Dogrulama />} />
          <Route path="/ebubekirtehikpdf" element={<EbubekirMYK />} />
          <Route path="/cigdemkocpdfcv" element={<CigdemKocCV />} />
          <Route path="/fevziyildiz" element={<FevziYildiz />} />
          <Route path="/dogrulama.html" element={<Navigate to="/dogrulama" replace />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
