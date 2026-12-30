import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileBottomBar from './components/MobileBottomBar';
import HomePage from './pages/HomePage';
import FsdaPage from './pages/FsdaPage';
import StockPage from './pages/StockPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-dark">
        <Navbar />
        {/* Offset for fixed announcement bar + navbar height (~96px) */}
        <main className="flex-1 pt-[94px] sm:pt-[96px]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/fsda" element={<FsdaPage />} />
            <Route path="/stock" element={<StockPage />} />
            <Route path="/fsda-stock" element={<Navigate to="/fsda" replace />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <MobileBottomBar />
      </div>
    </BrowserRouter>
  );
}
