import './App.css'
import Header from './View/Components/Header/Header'
import { Routes, Route } from 'react-router-dom'
import Contact from './View/layout/Contact/Contact'
import { Home } from './View/layout/Home/Home'
import ScrollToHash from './View/Components/ScrollToHash/ScrollToHash'
import Footer from './View/Components/Footer/Footer'
import About from './View/layout/About/About'
import Sale from './View/layout/Sale/Sale'
import { SaleDetail } from './View/layout/SaleDetail/SaleDetail.tsx'
import Projects from './View/layout/Projects/Projects'
import { t } from './View/DesignSystem/token'

function App() {
  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh', backgroundColor: t.paper }}>
      <Header />
      <main>
        {/* Scroll offset compensates for fixed Header */}
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/sale" element={<Sale />} />
          <Route path="/SaleDetail/:projectId" element={<SaleDetail />} />

        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
